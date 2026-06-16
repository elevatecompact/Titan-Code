use anyhow::Result;
use crate::display;
use crate::tui::{self, AppData};

pub async fn execute() -> Result<()> {
    display::print_banner();
    display::print_header(" LAUNCHING COMMAND CENTER ");

    println!();
    display::print_warning("Initializing TUI environment...");
    display::print_info("Loading system state...");
    display::print_info("Connecting to event stream...");
    display::print_success("Command center ready");

    display::print_separator();
    display::print_info("Press Tab to switch panels | ↑/↓ to scroll | Q to exit");
    display::print_separator();
    println!();

    let mut cmd = tui::CommandCenter::new(AppData::default());
    cmd.run()
}
