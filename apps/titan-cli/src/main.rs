use clap::{Parser, Subcommand};
use std::process;

mod commands;
mod config;
mod display;
mod tui;
mod types;

#[derive(Parser)]
#[command(name = "titan")]
#[command(about = "TITAN CODE — Software Reality Operating System", long_about = None)]
#[command(version = "1.0.0")]
#[command(args_conflicts_with_subcommands = true)]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// Analyze projects and repositories
    Analyze {
        #[arg(default_value = ".")]
        path: String,
        #[arg(short, long)]
        recursive: bool,
    },
    /// Build software autonomously
    Build {
        #[arg(default_value = ".")]
        path: String,
        #[arg(short, long)]
        watch: bool,
    },
    /// Predict risks and outcomes
    Predict {
        #[arg(default_value = "all")]
        prediction_type: String,
    },
    /// Run future simulations
    Simulate {
        #[arg(default_value = "deployment")]
        simulation_type: String,
        #[arg(short, long)]
        futures: Option<u32>,
    },
    /// Deploy systems
    Deploy {
        #[arg(default_value = "development")]
        environment: String,
        #[arg(short, long)]
        service: Option<String>,
    },
    /// Run security audits
    Secure {
        #[arg(default_value = ".")]
        target: String,
        #[arg(short, long)]
        fix: bool,
    },
    /// Display the reality graph
    Graph {
        #[arg(default_value = "project")]
        scope: String,
        #[arg(short, long)]
        format: Option<String>,
    },
    /// Manage autonomous agents
    Agents {
        #[command(subcommand)]
        action: AgentAction,
    },
    /// View ownership records
    Ownership {
        #[arg(default_value = ".")]
        target: String,
    },
    /// Monitor system health
    Monitor,
    /// Launch full-screen command center (TUI)
    CommandCenter,
    /// View intelligence dashboard
    Dashboard,
}

#[derive(Subcommand)]
enum AgentAction {
    /// List active agents
    List,
    /// Spawn a new agent
    Spawn {
        agent_type: String,
        #[arg(short, long)]
        task: Option<String>,
    },
    /// Terminate an agent
    Kill {
        agent_id: String,
    },
    /// Show agent details
    Inspect {
        agent_id: String,
    },
    /// Show agent swarm hierarchy
    Hierarchy,
}

#[tokio::main]
async fn main() {
    let cli = Cli::parse();

    let result = match &cli.command {
        Commands::Analyze { path, recursive } => commands::analyze::execute(path, *recursive).await,
        Commands::Build { path, watch } => commands::build::execute(path, *watch).await,
        Commands::Predict { prediction_type } => commands::predict::execute(prediction_type).await,
        Commands::Simulate { simulation_type, futures } => {
            commands::simulate::execute(simulation_type, *futures).await
        }
        Commands::Deploy { environment, service } => {
            commands::deploy::execute(environment, service.as_deref()).await
        }
        Commands::Secure { target, fix } => commands::secure::execute(target, *fix).await,
        Commands::Graph { scope, format } => commands::graph::execute(scope, format.as_deref()).await,
        Commands::Agents { action } => match action {
            AgentAction::List => commands::agents::list().await,
            AgentAction::Spawn { agent_type, task } => {
                commands::agents::spawn(agent_type, task.as_deref()).await
            }
            AgentAction::Kill { agent_id } => commands::agents::kill(agent_id).await,
            AgentAction::Inspect { agent_id } => commands::agents::inspect(agent_id).await,
            AgentAction::Hierarchy => commands::agents::hierarchy().await,
        },
        Commands::Ownership { target } => commands::ownership::execute(target).await,
        Commands::Monitor => commands::monitor::execute().await,
        Commands::CommandCenter => commands::command_center::execute().await,
        Commands::Dashboard => commands::dashboard::execute().await,
    };

    match result {
        Ok(_) => process::exit(0),
        Err(e) => {
            eprintln!("Error: {}", e);
            process::exit(1);
        }
    }
}
