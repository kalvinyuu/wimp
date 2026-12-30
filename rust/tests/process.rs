use axum::{
    body::Body,
    http::{header, Request, StatusCode},
};
use http_body_util::BodyExt;
use tower::ServiceExt;

/// Real fixture already in the repo, so tests exercise the same JPEG/PNG path a
/// user does. `wimp/benchmarks/images/image.png`.
const FIXTURE: &[u8] = include_bytes!("../../benchmarks/images/image.png");

fn post(uri: &str, content_type: &str, body: &'static [u8]) -> Request<Body> {
    Request::builder()
        .method("POST")
        .uri(uri)
        .header(header::CONTENT_TYPE, content_type)
        .body(Body::from(body))
        .expect("request")
}

#[tokio::test]
async fn health_is_up() {
    let response = wimp_rust::app()
        .oneshot(
            Request::builder()
                .uri("/health")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .expect("health");

    assert_eq!(response.status(), StatusCode::OK);
}

#[tokio::test]
async fn resizes_and_encodes_webp() {
    let response = wimp_rust::app()
        .oneshot(post(
            "/process?format=webp&quality=80&max_width=320",
            "image/png",
            FIXTURE,
        ))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(
        response.headers().get(header::CONTENT_TYPE).unwrap(),
        "image/webp"
    );
    assert_eq!(response.headers().get("x-wimp-format").unwrap(), "webp");

    let width: u32 = response
        .headers()
        .get("x-wimp-width")
        .unwrap()
        .to_str()
        .unwrap()
        .parse()
        .unwrap();
    assert_eq!(width, 320, "max_width should cap the output width");

    let bytes = response.into_body().collect().await.unwrap().to_bytes();
    assert_eq!(&bytes[0..4], b"RIFF");
    assert_eq!(&bytes[8..12], b"WEBP");
}

#[tokio::test]
async fn keep_re_encodes_in_source_format() {
    let response = wimp_rust::app()
        .oneshot(post(
            "/process?format=keep&max_width=256",
            "image/png",
            FIXTURE,
        ))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(
        response.headers().get(header::CONTENT_TYPE).unwrap(),
        "image/png"
    );
    assert_eq!(
        response.headers().get("x-wimp-source-format").unwrap(),
        "png"
    );
}

#[tokio::test]
async fn avif_is_actually_avif() {
    let response = wimp_rust::app()
        .oneshot(post(
            "/process?format=avif&quality=50&max_width=256",
            "image/png",
            FIXTURE,
        ))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::OK);
    assert_eq!(
        response.headers().get(header::CONTENT_TYPE).unwrap(),
        "image/avif"
    );
    let bytes = response.into_body().collect().await.unwrap().to_bytes();
    assert!(
        bytes.windows(4).any(|window| window == b"avif"),
        "AVIF output must carry the avif brand, not a silent PNG fallback"
    );
}

#[tokio::test]
async fn undecodable_body_is_422() {
    let response = wimp_rust::app()
        .oneshot(post("/process?format=webp", "image/png", b"not an image"))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::UNPROCESSABLE_ENTITY);
}

#[tokio::test]
async fn unknown_format_is_415() {
    let response = wimp_rust::app()
        .oneshot(post("/process?format=bmp", "image/png", FIXTURE))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::UNSUPPORTED_MEDIA_TYPE);
}

#[tokio::test]
async fn out_of_range_quality_is_400() {
    let response = wimp_rust::app()
        .oneshot(post("/process?format=webp&quality=0", "image/png", FIXTURE))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
}

#[tokio::test]
async fn empty_body_is_400() {
    let response = wimp_rust::app()
        .oneshot(post("/process?format=webp", "image/png", b""))
        .await
        .expect("process");

    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
}
