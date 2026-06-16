use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Serialize, Deserialize)]
pub struct Project {
    pub id: String,
    pub name: String,
    pub path: String,
    pub language: String,
    pub files: u64,
    pub dependencies: Vec<String>,
    pub last_analyzed: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Agent {
    pub id: String,
    pub agent_type: String,
    pub status: AgentStatus,
    pub task: Option<String>,
    pub created_at: String,
    pub memory: HashMap<String, String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub enum AgentStatus {
    Running,
    Idle,
    Failed,
    Terminated,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Prediction {
    pub id: String,
    pub prediction_type: String,
    pub probability: f64,
    pub impact: String,
    pub timeframe: String,
    pub description: String,
    pub recommended_action: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Simulation {
    pub id: String,
    pub simulation_type: String,
    pub futures: Vec<FutureScenario>,
    pub created_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct FutureScenario {
    pub name: String,
    pub probability: f64,
    pub description: String,
    pub metrics: HashMap<String, f64>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct OwnershipRecord {
    pub project_id: String,
    pub creator: String,
    pub created_at: String,
    pub version: String,
    pub signature: Option<String>,
    pub lineage: Vec<OwnershipEntry>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct OwnershipEntry {
    pub actor: String,
    pub action: String,
    pub timestamp: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct GraphNode {
    pub id: String,
    pub label: String,
    pub node_type: GraphNodeType,
    pub properties: HashMap<String, String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub enum GraphNodeType {
    Developer,
    Repository,
    Service,
    Api,
    Database,
    Infrastructure,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct GraphEdge {
    pub source: String,
    pub target: String,
    pub relationship: String,
    pub weight: f64,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct DeploymentResult {
    pub id: String,
    pub environment: String,
    pub service: String,
    pub status: DeploymentStatus,
    pub url: Option<String>,
    pub timestamp: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub enum DeploymentStatus {
    Success,
    Failed,
    InProgress,
    RollingBack,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct SecurityFinding {
    pub id: String,
    pub severity: String,
    pub title: String,
    pub description: String,
    pub file: Option<String>,
    pub line: Option<u64>,
    pub fix: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct MonitorStatus {
    pub system_health: String,
    pub active_agents: u64,
    pub uptime: String,
    pub memory_usage: f64,
    pub cpu_usage: f64,
    pub events_per_second: f64,
}
