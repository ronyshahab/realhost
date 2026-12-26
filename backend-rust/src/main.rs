mod recommendation3;
mod overpaying;
mod validation;

use recommendation3::recommend;
use overpaying::get_overpaying_score;

use axum::{
    http::{header, HeaderValue, Method,  StatusCode, Request},
    extract::{DefaultBodyLimit, State},
    Json,
    routing::{get, post},
    Router,
    response::{IntoResponse, Response},
    body::Body,
    middleware::{self, Next}
};

use std::{
    fs,
    net::SocketAddr,
    time::Duration,
    sync::Arc,
};

use tower_governor::{
    governor::GovernorConfigBuilder,
    GovernorLayer,
};

use serde_json::Value;
use tower_http::cors::CorsLayer;

use validation::RecommendationInput;

use tokio::sync::Semaphore;


async fn get_recommendation3(
    Json(input): Json<RecommendationInput>,
) -> Result<Json<Vec<Value>>, (StatusCode, String)> {

    input.validate()
        .map_err(|err| (StatusCode::BAD_REQUEST, err))?;

    let input = serde_json::to_value(input)
        .map_err(|_| (
            StatusCode::BAD_REQUEST,
            "Invalid input".to_string()
        ))?;

    let results = recommend(&input, 4)
        .map_err(|err| {
            eprintln!("Recommendation error: {err}");

            (
                StatusCode::INTERNAL_SERVER_ERROR,
                "Internal server error".to_string(),
            )
        })?;

    Ok(Json(results))
}

async fn concurrency_limit(
    State(semaphore): State<Arc<Semaphore>>,
    request: Request<axum::body::Body>,
    next: Next,
) -> Response {
    // Wait up to 10 seconds for an available slot.
    let permit = tokio::time::timeout(
        Duration::from_secs(10),
        semaphore.acquire_owned(),
    )
    .await;

    let _permit = match permit {
        Ok(Ok(permit)) => permit,

        _ => {
            return (
                axum::http::StatusCode::SERVICE_UNAVAILABLE,
                "Server is busy. Please try again later.",
            )
                .into_response();
        }
    };

    // The permit remains held until the request finishes.
    next.run(request).await
}


#[tokio::main]
async fn main() {
    let cors = CorsLayer::new()
        .allow_origin([
            HeaderValue::from_static("http://localhost::8089"),
        ])
        .allow_methods([Method::POST])
        .allow_headers([header::CONTENT_TYPE]);

    let governor_conf = GovernorConfigBuilder::default().per_second(2).burst_size(30).finish().unwrap();

    let semaphore = Arc::new(Semaphore::new(20));
        
    let protected_routes = Router::new()
        .route("/api/get_recommendation3", post(get_recommendation3))
        .route("/api/get_overpaying_score", post(get_overpaying_score))
        .layer(GovernorLayer::new(governor_conf));

    let app = Router::new()
        .merge(protected_routes)
        .route_layer(
        middleware::from_fn_with_state(
            semaphore,
            concurrency_limit,
        )
    )
        .layer(cors);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:8080")
        .await
        .unwrap();

    println!("Backend running at http://localhost:8080");

    axum::serve(
        listener,
        app.into_make_service_with_connect_info::<SocketAddr>(),
    )
    .await
    .unwrap();

}