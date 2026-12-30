use axum::{
    body::Bytes,
    extract::Query,
    http::{header, HeaderMap, HeaderName, HeaderValue, StatusCode},
    response::{IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use serde::Deserialize;
use tower_http::limit::RequestBodyLimitLayer;
use tower_http::trace::TraceLayer;

use crate::encode::{self, EncodeOptions, OutputFormat};
use crate::error::AppError;

/// Matches `MAX_FILE_SIZE` in `wimp/server/src/lib/r2.ts`, so the proxy and the
/// worker reject the same payloads.
pub const MAX_BODY_BYTES: usize = 1024 * 1024 * 50;

/// Query mirrors the `BatchPanel` controls: format, quality (0–100, as in the
/// UI), and a max width/height box. `format=keep` re-encodes in the source
/// format, which is what the client already does after a resize.
#[derive(Debug, Default, Deserialize)]
pub struct ProcessQuery {
    pub format: Option<String>,
    pub quality: Option<u16>,
    pub max_width: Option<u32>,
    pub max_height: Option<u32>,
}

struct Job {
    bytes: Bytes,
    format: String,
    quality: Option<u16>,
    max_width: Option<u32>,
    max_height: Option<u32>,
}

struct Processed {
    bytes: Vec<u8>,
    format: OutputFormat,
    width: u32,
    height: u32,
    source: String,
}

pub fn app() -> Router {
    Router::new()
        .route("/health", get(health))
        .route("/process", post(process))
        .layer(RequestBodyLimitLayer::new(MAX_BODY_BYTES))
        .layer(TraceLayer::new_for_http())
}

async fn health() -> Json<serde_json::Value> {
    Json(serde_json::json!({ "ok": true, "service": "wimp-rust" }))
}

async fn process(
    headers: HeaderMap,
    Query(query): Query<ProcessQuery>,
    body: Bytes,
) -> Result<Response, AppError> {
    if body.is_empty() {
        return Err(AppError::Empty);
    }

    let job = Job {
        bytes: body,
        format: query.format.unwrap_or_else(|| "keep".to_string()),
        quality: query.quality,
        max_width: query.max_width,
        max_height: query.max_height,
    };

    // Decoding and encoding are CPU-bound: a 12 MP AVIF encode would pin a
    // tokio worker for seconds. Hand the whole job to the blocking pool.
    let processed = tokio::task::spawn_blocking(move || run(job))
        .await
        .map_err(|e| AppError::Encode(format!("processing task failed: {e}")))??;

    let width = HeaderValue::from_str(&processed.width.to_string());
    let height = HeaderValue::from_str(&processed.height.to_string());

    let mut response = (
        StatusCode::OK,
        [
            (header::CONTENT_TYPE, processed.format.mime()),
            (header::CACHE_CONTROL, "no-store"),
        ],
        processed.bytes,
    )
        .into_response();

    let out = response.headers_mut();
    out.insert(
        HeaderName::from_static("x-wimp-format"),
        HeaderValue::from_static(processed.format.name()),
    );
    if let Ok(value) = HeaderValue::from_str(&processed.source) {
        out.insert(HeaderName::from_static("x-wimp-source-format"), value);
    }
    if let Ok(value) = width {
        out.insert(HeaderName::from_static("x-wimp-width"), value);
    }
    if let Ok(value) = height {
        out.insert(HeaderName::from_static("x-wimp-height"), value);
    }
    // Echoed so a future cache layer can key on the exact input, not a guess.
    if let Some(value) = headers
        .get(header::CONTENT_TYPE)
        .and_then(|v| v.to_str().ok())
        .and_then(|v| HeaderValue::from_str(v).ok())
    {
        out.insert(HeaderName::from_static("x-wimp-source-type"), value);
    }

    Ok(response)
}

fn run(job: Job) -> Result<Processed, AppError> {
    let image = encode::decode(&job.bytes)?;

    let source = image::guess_format(&job.bytes)
        .ok()
        .and_then(OutputFormat::from_image_format);

    let target = match job.format.as_str() {
        "keep" => source.unwrap_or(OutputFormat::Png),
        other => OutputFormat::parse(other)?,
    };

    let fitted = encode::fit(image, job.max_width, job.max_height);
    let (width, height) = {
        use image::GenericImageView;
        fitted.dimensions()
    };

    let quality = match job.quality {
        Some(q) if (1..=100).contains(&q) => Some(q as u8),
        Some(q) => {
            return Err(AppError::BadRequest(format!(
                "quality must be 1-100, got {q}"
            )))
        }
        None => None,
    };

    let options = EncodeOptions::new(target, quality)?;
    let bytes = encode::encode(&fitted, options)?;

    Ok(Processed {
        bytes,
        format: target,
        width,
        height,
        source: source.map_or_else(|| "unknown".to_string(), |f| f.name().to_string()),
    })
}
