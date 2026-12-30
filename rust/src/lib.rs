//! wimp-rust — a stateless image processor.
//!
//! Contract: `POST /process?format=&quality=&max_width=&max_height=` with the
//! encoded image as the request body. The response body is the encoded result
//! and `Content-Type` / `X-Wimp-*` headers describe it.
//!
//! It knows nothing about users, tenants, R2 or Postgres. `wimp/server` is the
//! only caller, and it forwards auth-scoped requests here over localhost.

pub mod encode;
pub mod error;
pub mod routes;

pub use error::AppError;
pub use routes::app;
