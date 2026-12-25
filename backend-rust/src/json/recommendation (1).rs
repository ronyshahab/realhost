use serde_json::{json, Value};
use std::{collections::HashSet, error::Error, fs::File, io::BufReader, path::PathBuf};

fn provider_file(kind: &str) -> Option<PathBuf> {
    let filename = match kind {
        "webhosting" => "webhosting.json",
        "wordpress" => "wordpress.json",
        "cloudhosting" => "cloudhosting.json",
        "resellerhosting" => "resellerhosting.json",
        "linuxvpsserver" => "linuxvpsserver.json",
        "windowsvpsserver" => "windowsvpsserver.json",
        "managedvpsserver" => "managedvpsserver.json",
        "managedwindowsvpsserver" => "managedwindowsvpsserver.json",
        "dedicatedlinuxserver" => "dedicatedlinuxserver.json",
        "dedicatedwindowsserver" => "dedicatedwindowsserver.json",
        "managedDedicatedLinuxServer" => "managedDedicatedLinuxServer.json",
        "managedDedicatedWindowsServer" => "managedDedicatedWindowsServer.json",
        _ => return None,
    };

    Some(
        PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("src")
            .join("json")
            .join("types")
            .join(filename),
    )
}

fn number(value: &Value) -> Option<f64> {
    value.as_f64().filter(|n| n.is_finite() && *n >= 0.0)
}

// Use only aliases with equivalent units and meaning. Missing feature values count as zero.
fn capacity(features: &Value, keys: &[&str]) -> Option<f64> {
    Some(optional_capacity(features, keys).unwrap_or(0.0))
}

// Use this when the requirement itself is optional, so an omitted input stays None.
fn optional_capacity(features: &Value, keys: &[&str]) -> Option<f64> {
    keys.iter().find_map(|&key| {
        let value = features.get(key)?;
        match value {
            Value::Bool(true) => Some(f64::INFINITY),
            Value::Bool(false) | Value::Null => None,
            value => number(value),
        }
    })
}

fn enabled(features: &Value, names: &[&str]) -> bool {
    names.iter().any(|key| features[*key].as_bool() == Some(true))
}

fn visit_providers<'a>(data: &'a Value, visit: &mut impl FnMut(&'a Value)) {
    match data {
        Value::Array(items) => {
            for item in items { visit_providers(item, visit); }
        }
        Value::Object(_) if data["plans"].is_array() => visit(data),
        _ => {}
    }
}

fn required(input: &Value, keys: &[&str]) -> Result<f64, String> {
    for &key in keys {
        if let Some(value) = input.get(key) {
            return match value {
                Value::Bool(true) => Ok(f64::INFINITY),
                Value::Bool(false) | Value::Null => {
                    Err(format!("{} must be a non-negative number or true", keys[0]))
                }
                value => number(value)
                    .ok_or_else(|| format!("{} must be a non-negative number or true", keys[0])),
            };
        }
    }

    Err(format!("{} must be a non-negative number or true", keys[0]))
}

const CPU_KEYS: &[&str] = &["cpu_core", "cpu_cores", "vcpus", "vcpu", "cpu"];
const VISIT_KEYS: &[&str] = &["monthly_traffic", "monthly_visit", "monthly_visits",
    "monthly_visitors", "visitors_per_month", "traffic"];
const BANDWIDTH_KEYS: &[&str] = &["bandwidth_gb", "bandwidth"];
const REFUND_KEYS: &[&str] = &["moneyback_days", "money_back_days", "money_back_guarantee_days",
    "moneyback", "money_back_guarantee"];

fn backup_days(f: &Value) -> Option<f64> {
    let positive = |key: &str| number(&f[key]).filter(|n| *n > 0.0);
    positive("backup_interval_days")
        .or_else(|| positive("backup_interval_hours").map(|hours| hours / 24.0))
        .or_else(|| positive("backup"))
        .or_else(|| positive("backups"))
        .or_else(|| enabled(f, &["backup", "backups", "daily_backups", "automated_daily_backups"]).then_some(1.0))
}

struct Offer<'a> {
    provider: &'a str,
    plan: &'a str,
    source_plan: &'a Value,
    tenure: u64,
    hard_requirements_met: bool,
    price: Option<f64>,
    renewal: Option<f64>,
    score: f64,
    bonus_points: u8,
    websites: f64,
    backup_interval: f64,
    refund_days: f64,
    visits: f64,
    unlimited: usize,
    cpu: f64,
    ram: f64,
    storage: f64,
    nvme: bool,
}


pub fn recommend(input: &Value) -> Result<Vec<Value>, Box<dyn Error>> {
    let kind = input["type"].as_str().ok_or("Missing hosting type")?;
    let path = provider_file(kind).ok_or("Unsupported hosting type")?;
    let file = File::open(&path)
        .map_err(|err| format!("Could not open {}: {err}", path.display()))?;

    let currency = input["currency"].as_str().unwrap_or("usd").to_lowercase();

    let price_key = match currency.as_str() {
        "usd" => "price",
        "inr" => "price_inr",
        "eur" => "price_eur",
        "gbp" => "price_gbp",
        _ => return Err("Unsupported currency".into()),
    };

    let data: Value = serde_json::from_reader(BufReader::new(file))?;

    let priority = input["priority"].as_str().unwrap_or("");
    let frustration = input["frustration"].as_str().unwrap_or("");

    let ram_required = required(input, &["ram", "ram_gb"])?;
    let storage_required = required(input, &["storage", "storage_gb"])?;
    let cpu_required = required(input, CPU_KEYS)?;

    let tenure_required = input["tenure"].as_u64().ok_or("Missing tenure")?;
    let target = number(&input["price"]).ok_or("Missing price")?;

    let backup_required = backup_days(input);
    let websites_required = optional_capacity(input, &["website", "websites"]);
    let refund_required = optional_capacity(input, REFUND_KEYS);
    let visits_required = optional_capacity(input, VISIT_KEYS);
    let bandwidth_required = optional_capacity(input, BANDWIDTH_KEYS);

    let cpanel_required = enabled(input, &["cpanel"]);
    let ip_required = enabled(input, &["dedicated_ip"]);
    let security_required = enabled(input, &["security"]);
    let ssl_required = enabled(input, &["free_ssl"]);
    let domain_required = enabled(input, &["include_domain", "free_domain"]);
    let cdn_required = enabled(input, &["cdn", "cdn_required"]);

    // Ranking comparator: fast priority always puts fully compliant plans first.
    let compare = |a: &Offer, b: &Offer| {
        let hard_match_order = if priority == "fast" {
            b.hard_requirements_met.cmp(&a.hard_requirements_met)
        } else {
            std::cmp::Ordering::Equal
        };

        hard_match_order
            .then_with(|| b.price.is_some().cmp(&a.price.is_some()))
            .then_with(|| {
                (b.score + f64::from(b.bonus_points))
                    .total_cmp(&(a.score + f64::from(a.bonus_points)))
            })
            .then_with(|| {
                if priority == "cost" {
                    a.price.unwrap_or(f64::INFINITY)
                        .total_cmp(&b.price.unwrap_or(f64::INFINITY))
                } else if priority == "fast" {
                    a.price.map_or(f64::INFINITY, |p| (p - target).abs())
                        .total_cmp(&b.price.map_or(f64::INFINITY, |p| (p - target).abs()))
                        .then_with(|| b.cpu.total_cmp(&a.cpu))
                        .then_with(|| b.ram.total_cmp(&a.ram))
                        .then_with(|| b.nvme.cmp(&a.nvme))
                        .then_with(|| b.storage.total_cmp(&a.storage))
                } else {
                    std::cmp::Ordering::Equal
                }
            })
            .then_with(|| b.websites.total_cmp(&a.websites))
            .then_with(|| a.backup_interval.total_cmp(&b.backup_interval))
            .then_with(|| b.refund_days.total_cmp(&a.refund_days))
            .then_with(|| b.visits.total_cmp(&a.visits))
            .then_with(|| b.unlimited.cmp(&a.unlimited))
            .then_with(|| {
                a.price.unwrap_or(f64::INFINITY)
                    .total_cmp(&b.price.unwrap_or(f64::INFINITY))
            })
            .then_with(|| a.tenure.cmp(&b.tenure))
            .then_with(|| a.provider.cmp(b.provider))
            .then_with(|| a.plan.cmp(b.plan))
    };

    let mut offers: Vec<Offer<'_>> = Vec::new();

    visit_providers(&data, &mut |provider| {
        let name = provider["provider_name"]
            .as_str()
            .or_else(|| provider["provider"].as_str())
            .unwrap_or("Unknown provider")
            .trim();

        for plan in provider["plans"].as_array().unwrap() {
            let matches_type = plan["type"].as_str() == Some(kind);

            let f = &plan["features"];

            let ram = capacity(f, &["ram", "ram_gb"]);
            let storage = capacity(f, &["storage", "storage_gb"]);
            let cpu = capacity(f, CPU_KEYS);
            let bandwidth = capacity(f, BANDWIDTH_KEYS);

            let ram_value = ram.unwrap_or(0.0);
            let storage_value = storage.unwrap_or(0.0);
            let cpu_value = cpu.unwrap_or(0.0);
            let bandwidth_value = bandwidth.unwrap_or(0.0);

            let unlimited = [ram, storage, cpu, bandwidth]
                .iter()
                .filter(|&&n| n == Some(f64::INFINITY))
                .count();

            let hard_requirements_met =
                ram_value >= ram_required
                && cpu_value >= cpu_required
                && storage_value >= storage_required;

            let mut score: f64 = 10.0;
            let penalty_multiplier = if priority == "fast" { 5.0 } else { 2.0 };

            // RAM, CPU and storage shortages are scored proportionally.
            for (available, minimum) in [
                (ram_value, ram_required),
                (cpu_value, cpu_required),
                (storage_value, storage_required),
            ] {
                if minimum > 0.0 && available < minimum {
                    score -= ((minimum - available) / minimum) * penalty_multiplier;
                }
            }

            let nvme = f["storage_type"]
                .as_str()
                .unwrap_or("")
                .to_ascii_uppercase()
                .contains("NVME");

            if matches!(frustration, "slow website" | "value slow website") {
                let ram_type = f["ram_type"]
                    .as_str()
                    .unwrap_or("")
                    .to_uppercase();

                if ram_type.contains("DDR4") || !nvme {
                    score -= 1.0;
                }
            }

            let websites = if enabled(f, &["unlimited_websites"]) {
                f64::INFINITY
            } else {
                capacity(f, &["websites", "website"]).unwrap_or(1.0)
            };

            let visits = capacity(f, VISIT_KEYS);
            let refund = capacity(f, REFUND_KEYS);
            let interval = backup_days(f);

            for (minimum, actual) in [
                (websites_required, Some(websites)),
                (visits_required, visits),
                (refund_required, refund),
                (bandwidth_required, bandwidth),
            ] {
                if minimum.is_some_and(|min| actual.is_none_or(|n| n < min)) {
                    score -= 1.0;
                }
            }

            if backup_required.is_some_and(|days| interval.is_none_or(|n| n > days)) {
                score -= 1.0;
            }

            let dedicated_ip = enabled(f, &["free_dedicated_ip", "dedicated_ip"])
                || capacity(f, &["dedicated_ips", "dedicated_ip_count", "dedicated_ip"])
                    .is_some_and(|count| count >= 1.0);

            let cpanel = enabled(f, &["cpanel"])
                || f["control_panel"]
                    .as_str()
                    .is_some_and(|s| s.eq_ignore_ascii_case("cpanel"));

            for (requested, included) in [
                (ip_required, dedicated_ip),
                (cpanel_required, cpanel),
                (
                    security_required,
                    enabled(f, &[
                        "security",
                        "firewall",
                        "malware_scanning",
                        "ddos_protection",
                    ]),
                ),
            ] {
                if requested && !included {
                    score -= 1.0;
                }
            }

            let mut bonus_points = 0;

            for (requested, included) in [
                (ssl_required, enabled(f, &["free_ssl", "free_ssl_certificate"])),
                (domain_required, enabled(f, &["free_domain"])),
                (
                    cdn_required,
                    enabled(f, &["cdn", "free_cdn", "cloudflare_cdn"]),
                ),
            ] {
                if requested {
                    if included {
                        bonus_points += 1;
                    } else {
                        score -= 1.0;
                    }
                }
            }

            // Pick the closest available tenure. On an equal-distance tie, prefer the shorter term.
            let closest_quote = |rows: &Value, desired_tenure: u64| {
                let rows = rows.as_array()?;
                rows.iter()
                    .filter_map(|row| {
                        let tenure = row["tenure"].as_u64()?;
                        let price = number(&row[price_key])?;
                        Some((tenure, price))
                    })
                    .min_by_key(|(tenure, _)| (tenure.abs_diff(desired_tenure), *tenure))
            };

            let price_quote = closest_quote(&plan["prices"], tenure_required);
            let price_tenure = price_quote.map(|(tenure, _)| tenure).unwrap_or(0);
            let price = price_quote.map(|(_, amount)| amount);
            // Match renewal price to the tenure used for the initial price where possible.
            let renewal = if price_quote.is_some() {
                closest_quote(&plan["renewal_price"], price_tenure).map(|(_, amount)| amount)
            } else {
                closest_quote(&plan["renewal_price"], tenure_required).map(|(_, amount)| amount)
            };

            // Penalize plans whose longest available term is shorter than requested.
            let max_tenure = plan["prices"]
                .as_array()
                .and_then(|rows| rows.iter().filter_map(|row| row["tenure"].as_u64()).max());

            let tenure_multiplier = if priority == "fast" { 10.0 } else { 5.0 };
            let tenure_penalty = max_tenure
                .filter(|&max| max < tenure_required)
                .map(|max| {
                    if tenure_required > 0 {
                        ((tenure_required - max) as f64 / tenure_required as f64)
                            * tenure_multiplier
                    } else {
                        0.0
                    }
                })
                .unwrap_or(0.0);

            let mut offer_score = score;

            // Price is treated more strictly for cost priority than for fast priority.
            let price_multiplier = match priority {
                "cost" => 10.0,
                "fast" => 5.0,
                _ => 2.0,
            };
            offer_score -= match price {
                None => 1000.0,
                Some(p) if target > 0.0 && p > target => {
                    ((p - target) / target) * price_multiplier
                }
                Some(_) => 0.0,
            };

            // Renewal-price increase is also penalized more heavily for cost priority.
            if let (Some(p), Some(r)) = (price, renewal) {
                if p > 0.0 && r > p {
                    let renewal_multiplier = if priority == "cost" { 3.0 } else { 1.0 };
                    offer_score -= ((r - p) / p) * renewal_multiplier;
                }
            }

            // Apply the tenure shortfall penalty for both priorities.
            offer_score -= tenure_penalty;

            if matches!(frustration, "high renewal close" | "high renewal cost")
                && !matches!((price, renewal), (Some(p), Some(r)) if r <= p * 1.5)
            {
                offer_score -= 1.0;
            }

            if matches!(priority, "future growth" | "future_growth")
                && !matches!((price, renewal), (Some(p), Some(r)) if r <= p * 1.1)
            {
                offer_score -= 1.0;
            }

            let candidate = Offer {
                provider: name,
                source_plan: plan,
                plan: plan["plan_name"].as_str().unwrap_or("Unnamed plan"),
                tenure: price_tenure,
                hard_requirements_met,
                price,
                renewal,
                score: offer_score,
                unlimited,
                bonus_points,

                websites: websites_required.map_or(0.0, |_| websites),
                backup_interval: backup_required.and(interval).unwrap_or(f64::INFINITY),
                refund_days: refund_required.and(refund).unwrap_or(0.0),
                visits: visits_required.and(visits).unwrap_or(0.0),

                cpu: cpu_value,
                ram: ram_value,
                storage: storage_value,
                nvme,
            };

            offers.push(candidate);
        }
    });

    offers.sort_by(compare);

    // Keep only one plan per provider.
    let mut seen_providers = HashSet::new();

    offers.retain(|offer| seen_providers.insert(offer.provider));

    Ok(offers
        .into_iter()
        .take(4)
        .enumerate()
        .map(|(index, o)| {
            json!({
                "rank": index + 1,
                "provider_name": o.provider,
                "plan": o.source_plan,
                "score": o.score.max(0.0),
                "bonus_points": o.bonus_points,
                "ranking_score": (o.score + f64::from(o.bonus_points)).max(0.0),
                "tenure": o.tenure,
                "requested_tenure": tenure_required,
                "hard_requirements_met": o.hard_requirements_met,
                "currency": currency,
                "monthly_price": o.price,
                "monthly_renewal_price": o.renewal
            })
        })
        .collect())
}
