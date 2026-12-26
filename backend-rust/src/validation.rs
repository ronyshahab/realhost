
use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]

pub struct RecommendationInput {
    #[serde(rename = "type")]
    pub hosting_type: String,

    pub currency: String,
    pub priority: String,
    pub tenure: u64,
    pub price: f64,

    pub ram: f64,
    pub storage: f64,
    pub cpu_core: f64,

    pub bandwidth: f64,
    pub backup: f64,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub moneyback: Option<f64>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub website: Option<f64>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub monthly_visit: Option<f64>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub free_ssl: Option<bool>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub security: Option<bool>,
    
    #[serde(skip_serializing_if = "Option::is_none")]
    pub dedicated_ip: Option<bool>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub include_domain: Option<bool>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub cdn: Option<bool>,

    #[serde(skip_serializing_if = "Option::is_none")]
    pub cpanel: Option<bool>
    
}

impl RecommendationInput {
    pub fn validate(&self) -> Result<(), String> {
        // Currency validation
        if !["usd", "inr", "eur", "gbp"].contains(&self.currency.as_str()) {
            return Err("Unsupported currency".into());
        }

        // Priority validation
        if !["cost", "fast", "future growth", "future_growth"]
            .contains(&self.priority.as_str())
        {
            return Err("Invalid priority".into());
        }

        // Hosting type validation
        if self.hosting_type.trim().is_empty() {
            return Err("Hosting type cannot be empty".into());
        }

        // Tenure validation
        if self.tenure == 0 || self.tenure > 120 {
            return Err("Tenure must be between 1 and 120 months".into());
        }

        // Numeric validation
        let numeric_values = [
            ("price", self.price),
            ("ram", self.ram),
            ("storage", self.storage),
            ("cpu_core", self.cpu_core),
            ("bandwidth", self.bandwidth),
            ("backup", self.backup),
            ("moneyback", self.moneyback.expect("REASON")),
        ];

        for (name, value) in numeric_values {
            if !value.is_finite() || value < 0.0 {
                return Err(format!("Invalid value for {name}"));
            }
        }

        // Prevent unreasonable values
        if self.price > 100000.0
            || self.ram > 1000.0
            || self.storage > 100000.0
            || self.cpu_core > 4096.0
            || self.backup > 365.0
            || self.moneyback > Some(365.0)
        {
            return Err("One or more values exceed allowed limits".into());
        }

        Ok(())
    }
}
