use std::net::SocketAddr;

use tracing_subscriber::EnvFilter;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    tracing_subscriber::fmt()
        .with_env_filter(
            EnvFilter::try_from_default_env().unwrap_or_else(|_| EnvFilter::new("info")),
        )
        .init();

    // Localhost by default on purpose: this service is unauthenticated. Only the
    // Hono proxy should be able to reach it.
    let address: SocketAddr = std::env::var("WIMP_RUST_ADDR")
        .unwrap_or_else(|_| "127.0.0.1:8790".to_string())
        .parse()?;

    let listener = tokio::net::TcpListener::bind(address).await?;
    tracing::info!("wimp-rust listening on http://{address}");

    axum::serve(listener, wimp_rust::app()).await?;
    Ok(())
}
