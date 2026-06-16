use std::path::PathBuf;

pub struct Config {
    pub data_dir: PathBuf,
    pub api_endpoint: String,
    pub log_level: String,
}

impl Default for Config {
    fn default() -> Self {
        Self {
            data_dir: dirs_data_dir(),
            api_endpoint: std::env::var("TITAN_API_ENDPOINT")
                .unwrap_or_else(|_| "http://localhost:8080".to_string()),
            log_level: std::env::var("TITAN_LOG_LEVEL")
                .unwrap_or_else(|_| "info".to_string()),
        }
    }
}

fn dirs_data_dir() -> PathBuf {
    let base = std::env::var("TITAN_DATA_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(|_| {
            let home = std::env::var("HOME")
                .or_else(|_| std::env::var("USERPROFILE"))
                .unwrap_or_else(|_| ".".to_string());
            PathBuf::from(home).join(".titan")
        });
    std::fs::create_dir_all(&base).ok();
    base
}
