use axum::{http::StatusCode, Json};
use serde_json::{json, Map, Value};

use crate::recommendation3::{
    backup_days, recommend, BANDWIDTH_KEYS, CPU_KEYS, REFUND_KEYS, VISIT_KEYS,
};

// Cap, so "unlimited" or a 100x difference can't swamp every other field.
const MAX_POINTS: f64 = 5.0;

/// A positive amount under any of the aliases. `true` means unlimited.
fn amount(value: &Value, keys: &[&str]) -> Option<f64> {
    keys.iter().find_map(|&key| match value.get(key)? {
        Value::Bool(true) => Some(f64::INFINITY),
        v => v.as_f64().filter(|n| n.is_finite() && *n > 0.0),
    })
}

fn has(value: &Value, keys: &[&str]) -> bool {
    keys.iter().any(|&key| value[key].as_bool() == Some(true))
}

/// Returns (user points, best points). The weaker side gets 1, the stronger
/// side gets how many times better it is (2x RAM = 2 points).
fn higher_is_better(user: Option<f64>, best: Option<f64>) -> (f64, f64) {
    match (user, best) {
        (Some(u), Some(b)) if u == b => (1.0, 1.0),
        (Some(u), Some(b)) if u > b => ((u / b).min(MAX_POINTS), 1.0),
        (Some(u), Some(b)) => (1.0, (b / u).min(MAX_POINTS)),
        (Some(_), None) => (1.0, 0.0),
        (None, Some(_)) => (0.0, 1.0),
        (None, None) => (0.0, 0.0),
    }
}

/// For price and backup interval, where half the value is twice as good.
fn lower_is_better(user: Option<f64>, best: Option<f64>) -> (f64, f64) {
    higher_is_better(user.map(|v| 1.0 / v), best.map(|v| 1.0 / v))
}

fn round(n: f64) -> f64 {
    (n * 100.0).round() / 100.0
}

/// `user` is the request body (their current plan).
/// `best` is one item returned by `recommend`.
fn compare(user: &Value, best: &Value) -> (f64, f64, Map<String, Value>) {
    let features = &best["plan"]["features"];
    let mut rows: Vec<(&str, (f64, f64))> = Vec::new();

    // Numeric specs. Fields the user did not send are skipped.
    let specs: [(&str, &[&str]); 6] = [
        ("ram", &["ram", "ram_gb"]),
        ("cpu", CPU_KEYS),
        ("storage", &["storage", "storage_gb"]),
        ("bandwidth", BANDWIDTH_KEYS),
        ("visits", VISIT_KEYS),
        ("refund_days", REFUND_KEYS),
    ];
    for (label, keys) in specs {
        if let Some(mine) = amount(user, keys) {
            rows.push((label, higher_is_better(Some(mine), amount(features, keys))));
        }
    }

    let website_keys: &[&str] = &["website", "websites"];
    if let Some(mine) = amount(user, website_keys) {
        let theirs = if has(features, &["unlimited_websites"]) {
            Some(f64::INFINITY)
        } else {
            amount(features, website_keys).or(Some(1.0))
        };
        rows.push(("websites", higher_is_better(Some(mine), theirs)));
    }

    // Prices (monthly, in the requested currency).
    for (label, user_key, best_key) in [
        ("price", "price", "monthly_price"),
        ("renewal_price", "renewal_price", "monthly_renewal_price"),
    ] {
        if let Some(mine) = amount(user, &[user_key]) {
            rows.push((label, lower_is_better(Some(mine), amount(best, &[best_key]))));
        }
    }

    if let Some(mine) = backup_days(user) {
        rows.push(("backup", lower_is_better(Some(mine), backup_days(features))));
    }

    // Yes/no features: 1 point to each side that has it.
    let point = |included: bool| if included { 1.0 } else { 0.0 };
    let flags: [(&str, &[&str], &[&str]); 6] = [
        ("cpanel", &["cpanel"], &["cpanel"]),
        ("dedicated_ip", &["dedicated_ip"], &["dedicated_ip", "free_dedicated_ip"]),
        ("security", &["security"], &["security", "firewall", "malware_scanning", "ddos_protection"]),
        ("ssl", &["free_ssl"], &["free_ssl", "free_ssl_certificate"]),
        ("domain", &["include_domain", "free_domain"], &["free_domain"]),
        ("cdn", &["cdn", "cdn_required"], &["cdn", "free_cdn", "cloudflare_cdn"]),
    ];
    for (label, user_keys, plan_keys) in flags {
        if user_keys.iter().any(|&key| user.get(key).is_some()) {
            let mut included = has(features, plan_keys);
            if label == "cpanel" {
                included |= features["control_panel"]
                    .as_str()
                    .is_some_and(|s| s.eq_ignore_ascii_case("cpanel"));
            }
            if label == "dedicated_ip" {
                included |= amount(features, &["dedicated_ips", "dedicated_ip_count", "dedicated_ip"])
                    .is_some_and(|n| n >= 1.0);
            }
            rows.push((label, (point(has(user, user_keys)), point(included))));
        }
    }

    if let Some(mine) = user["storage_type"].as_str() {
        let nvme = |s: &str| s.to_ascii_uppercase().contains("NVME");
        let theirs = nvme(features["storage_type"].as_str().unwrap_or(""));
        // Both get 1 for having storage; NVMe earns 1 more.
        rows.push(("storage_type", (1.0 + point(nvme(mine)), 1.0 + point(theirs))));
    }

    let (mut user_score, mut best_score) = (0.0, 0.0);
    let mut breakdown = Map::new();
    for (label, (u, b)) in rows {
        user_score += u;
        best_score += b;
        breakdown.insert(label.to_string(), json!({ "user": round(u), "best": round(b) }));
    }

    (round(user_score), round(best_score), breakdown)
}

pub async fn get_overpaying_score(
    Json(input): Json<Value>,
) -> Result<Json<Value>, (StatusCode, String)> {
    let plans = recommend(&input, 1)
        .map_err(|err| (StatusCode::INTERNAL_SERVER_ERROR, err.to_string()))?;

    let best = plans
        .first()
        .ok_or((StatusCode::NOT_FOUND, "No plan found".to_string()))?;

    let (user_score, best_score, breakdown) = compare(&input, best);

    Ok(Json(json!({
        "user_score": user_score,
        "best_plan_score": best_score,
        "breakdown": breakdown,
        "best_plan": best
    })))
}