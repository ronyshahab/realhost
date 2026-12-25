mod recommendation3;
mod overpaying;

use recommendation3::recommend;
use overpaying::get_overpaying_score;

use axum::{
    http::StatusCode,
    Json,
    routing::{get, post},
    Router,
};
use std::fs;
use serde_json::Value;
use tower_http::cors::{Any, CorsLayer};

async fn home() -> &'static str {
    "RealHost backend is running!"
}

pub async fn get_plans() -> Json<Value> {
    let data = fs::read_to_string("src/json/output.json")
        .expect("Failed to read output.json");

    let plans: Value = serde_json::from_str(&data)
        .expect("Failed to parse output.json");

    Json(plans)
}

async fn get_recommendation3(
    Json(input): Json<Value>,
) -> Result<Json<Vec<Value>>, (StatusCode, String)> {
    let results = recommend(&input, 4)
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err.to_string()))?;

    Ok(Json(results))
}

#[tokio::main]
async fn main() {
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/", get(home))
        .route("/api/get_plans", get(get_plans))
        .route("/api/get_recommendation3", post(get_recommendation3))
        .route("/api/get_overpaying_score", post(get_overpaying_score))
        .layer(cors);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:8080")
        .await
        .unwrap();

    println!("Backend running at http://localhost:8080");

    axum::serve(listener, app).await.unwrap();
}