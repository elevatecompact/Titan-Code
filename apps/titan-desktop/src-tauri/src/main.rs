#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::Serialize;

#[derive(Serialize)]
struct SystemInfo {
    status: String,
    version: String,
    agents_active: u32,
    uptime: String,
}

#[tauri::command]
fn get_system_info() -> SystemInfo {
    SystemInfo {
        status: "operational".into(),
        version: "1.0.0".into(),
        agents_active: 6,
        uptime: "14d 6h 32m".into(),
    }
}

#[tauri::command]
fn get_predictions() -> Vec<Prediction> {
    vec![
        Prediction { id: "p1".into(), prediction_type: "defect".into(), probability: 0.87, impact: "high".into(), description: "Critical bug in payment module".into() },
        Prediction { id: "p2".into(), prediction_type: "outage".into(), probability: 0.91, impact: "critical".into(), description: "Database connection pool exhaustion".into() },
        Prediction { id: "p3".into(), prediction_type: "security".into(), probability: 0.94, impact: "critical".into(), description: "SQL injection vulnerability".into() },
    ]
}

#[derive(Serialize)]
struct Prediction {
    id: String,
    prediction_type: String,
    probability: f64,
    impact: String,
    description: String,
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![get_system_info, get_predictions])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
