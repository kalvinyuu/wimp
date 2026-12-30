use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::json;

/// Everything a caller can do wrong is one of these. The HTTP status is part of
/// the contract the Hono proxy forwards verbatim, so keep the mapping stable.
#[derive(Debug, thiserror::Error)]
pub enum AppError {
    #[error("unsupported format: {0}")]
    UnsupportedFormat(String),

    #[error("invalid parameter: {0}")]
    BadRequest(String),

    #[error("could not decode image: {0}")]
    Decode(String),

    #[error("could not encode image: {0}")]
    Encode(String),

    #[error("empty request body")]
    Empty,
}

impl AppError {
    fn status(&self) -> StatusCode {
        match self {
            // 415: the bytes are an image we can't read, or a format we can't write.
            AppError::UnsupportedFormat(_) => StatusCode::UNSUPPORTED_MEDIA_TYPE,
            AppError::BadRequest(_) => StatusCode::BAD_REQUEST,
            AppError::Empty => StatusCode::BAD_REQUEST,
            // 422: well-formed upload, but not a decodable image.
            AppError::Decode(_) => StatusCode::UNPROCESSABLE_ENTITY,
            AppError::Encode(_) => StatusCode::INTERNAL_SERVER_ERROR,
        }
    }
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let status = self.status();
        (status, Json(json!({ "error": self.to_string() }))).into_response()
    }
}
