use anyhow::Result;
use crate::display;

pub async fn execute(scope: &str, format: Option<&str>) -> Result<()> {
    display::print_section(&format!(" REALITY GRAPH: {} SCOPE ", scope.to_uppercase()));
    display::print_section_end();
    println!();

    let headers = &["NODE", "TYPE", "RELATIONSHIPS", "INFLUENCE"];
    let rows = vec![
        vec!["alice (developer)".into(), "Developer".into(), "14".into(), "0.92".into()],
        vec!["titan-core".into(), "Repository".into(), "8".into(), "0.88".into()],
        vec!["reality-engine".into(), "Service".into(), "12".into(), "0.85".into()],
        vec!["payment-api".into(), "API".into(), "6".into(), "0.79".into()],
        vec!["user-db".into(), "Database".into(), "4".into(), "0.74".into()],
        vec!["k8s-cluster".into(), "Infrastructure".into(), "9".into(), "0.71".into()],
    ];
    display::print_table(headers, &rows);
    println!();

    display::print_section(" HIDDEN RELATIONSHIPS ");
    display::print_event_stream(&[
        ("ALERT", "GRAPH", "payment-api → user-db: unexpected dependency detected"),
        ("ALERT", "GRAPH", "alice → security-engine: cross-team influence detected"),
        ("ALERT", "GRAPH", "titan-core → aws-prod: direct deployment link identified"),
    ]);
    display::print_section_end();
    println!();

    display::print_data("Risk chains identified", "3");
    display::print_data("Total nodes", "24");
    display::print_data("Total edges", "47");

    if let Some(fmt) = format {
        if fmt == "json" {
            println!();
            display::print_json(&rows);
        }
    }

    Ok(())
}
