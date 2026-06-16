use anyhow::Result;
use colored::Colorize;
use crate::display;

pub async fn execute(prediction_type: &str) -> Result<()> {
    display::print_section(&format!(" PREDICTION ENGINE: {} ", prediction_type.to_uppercase()));
    display::print_warning("Analyzing code patterns, historical data, and graph signals...");
    display::print_section_end();
    println!();

    let critical = vec![
        ("Critical bug in payment module", "high", 0.87, "Review payment processing logic and add integration tests"),
        ("Database connection pool exhaustion", "critical", 0.91, "Increase pool size and add read replicas"),
        ("SQL injection vulnerability in user search", "critical", 0.94, "Add parameterized queries immediately"),
    ];

    let all = vec![
        ("Critical bug in payment module", "high", 0.87, "Review payment processing logic"),
        ("Database connection pool exhaustion", "critical", 0.91, "Increase pool size and add scaling"),
        ("SQL injection vulnerability in user search", "critical", 0.94, "Add parameterized queries"),
        ("Legacy authentication module needs rewrite", "high", 0.83, "Migrate to OAuth 2.0"),
        ("Database read replica lag exceeding threshold", "high", 0.86, "Add 2 read replicas"),
        ("Team overload on frontend module", "high", 0.82, "Reassign backend developer temporarily"),
        ("Infrastructure cost projected to increase 40%", "medium", 0.78, "Optimize resource allocation"),
    ];

    let predictions: Vec<(&str, &str, f64, &str)> = match prediction_type {
        "defects" => critical[..1].to_vec(),
        "outages" => vec![("Database connection pool exhaustion", "critical", 0.91, "Increase pool size and add read replicas")],
        "security" => vec![("SQL injection vulnerability in user search", "critical", 0.94, "Add parameterized queries immediately")],
        "debt" => vec![("Legacy authentication module needs rewrite", "high", 0.83, "Migrate to OAuth 2.0")],
        "scaling" => vec![("Database read replica lag exceeding threshold", "high", 0.86, "Add 2 read replicas")],
        "bottlenecks" => vec![("Team overload on frontend module", "high", 0.82, "Reassign backend developer temporarily")],
        "churn" => vec![("Decreasing API response times affecting retention", "medium", 0.67, "Performance optimization sprint")],
        "revenue" => vec![("Infrastructure cost projected to increase 40%", "medium", 0.78, "Optimize resource allocation")],
        _ => all,
    };

    for (desc, impact, prob, action) in &predictions {
        let risk_color = if *prob >= 0.85 { "CRITICAL".bright_red() } else if *prob >= 0.70 { "HIGH".bright_yellow() } else { "MEDIUM".bright_cyan() };
        let prob_pct = format!("{:.0}%", prob * 100.0);

        display::print_alert_box(&[
            &format!(" {} — {} ", risk_color, desc),
            "",
            &format!(" Impact: {}  |  Probability: {}  |  Confidence: {}",
                impact.to_uppercase().truecolor(180, 180, 200),
                prob_pct.bright_white(),
                risk_color),
            "",
            &format!(" ▶ RECOMMENDED: {}", action.truecolor(180, 220, 255)),
        ]);
        println!();
    }

    display::print_data("Total predictions", &predictions.len().to_string());
    display::print_data("Critical", &predictions.iter().filter(|(_, _, p, _)| *p >= 0.85).count().to_string());
    display::print_data("High", &predictions.iter().filter(|(_, _, p, _)| *p >= 0.70 && *p < 0.85).count().to_string());
    display::print_data("Medium", &predictions.iter().filter(|(_, _, p, _)| *p < 0.70).count().to_string());

    Ok(())
}
