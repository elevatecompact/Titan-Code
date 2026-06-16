use colored::*;

const SEP: &str = "═";
const PAD: &str = " ";
const CORNER_TL: &str = "╔";
const CORNER_TR: &str = "╗";
const CORNER_BL: &str = "╚";
const CORNER_BR: &str = "╝";
const H_LINE: &str = "═";
const V_LINE: &str = "║";
const T_DOWN: &str = "╦";
const T_UP: &str = "╩";
const T_RIGHT: &str = "╠";
const T_LEFT: &str = "╣";
const CROSS: &str = "╬";

pub fn print_banner() {
    println!(
        "{}",
        format!(
            "\n{}",
            "╔══════════════════════════════════════════════════════════════════════════╗"
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{}║",
            format!(
                "{:^72}",
                "███╗   ███╗████████╗██╗ ██████╗ ██████╗ ██████╗ ██████╗ ██████╗ ██████╗ "
            )
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{}║",
            format!(
                "{:^72}",
                "████╗ ████║╚══██╔══╝██║██╔════╝██╔═══██╗██╔══██╗██╔══██╗██╔══██╗██╔══██╗"
            )
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{}║",
            format!(
                "{:^72}",
                "██╔████╔██║   ██║   ██║██║     ██║   ██║██████╔╝██████╔╝██████╔╝██████╔╝"
            )
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{}║",
            format!(
                "{:^72}",
                "██║╚██╔╝██║   ██║   ██║██║     ██║   ██║██╔══██╗██╔══██╗██╔══██╗██╔══██╗"
            )
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{}║",
            format!(
                "{:^72}",
                "██║ ╚═╝ ██║   ██║   ██║╚██████╗╚██████╔╝██║  ██║██████╔╝██████╔╝██████╔╝"
            )
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{}║",
            format!(
                "{:^72}",
                "╚═╝     ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚═════╝ ╚═════╝ "
            )
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{:^72}║",
            ""
        )
        .bright_green()
    );
    println!(
        "{}",
        format!(
            "║{:^72}║",
            "SOFTWARE REALITY OPERATING SYSTEM"
        )
        .bright_cyan()
    );
    println!(
        "{}",
        format!(
            "║{:^72}║",
            "AUTONOMOUS INTELLIGENCE PLATFORM v1.0.0"
        )
        .bright_cyan()
    );
    println!(
        "{}",
        format!(
            "╚══════════════════════════════════════════════════════════════════════════╝"
        )
        .bright_green()
    );
}

pub fn print_header(text: &str) {
    let width = 72.min(text.len() + 8);
    let pad = (width - text.len() - 4) / 2;
    println!(
        "{}",
        format!(
            "╔{}╗\n║{:>pad$}{}{:pad$}║\n╚{}╝",
            "═".repeat(width - 2),
            "",
            text.bright_cyan().bold(),
            "",
            "═".repeat(width - 2),
            pad = pad
        )
        .bright_green()
    );
}

pub fn print_section(title: &str) {
    println!(
        "{}",
        format!(
            "┏━━━ {} ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓",
            title.bright_cyan().bold()
        )
        .bright_green()
    );
}

pub fn print_section_end() {
    println!("{}", "┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛".bright_green());
}

pub fn print_status_line(items: &[(&str, &str, &str)]) {
    let line: String = items
        .iter()
        .map(|(icon, label, value)| {
            format!(
                " {} {} {} ",
                icon.bright_cyan(),
                label.truecolor(180, 180, 200),
                value.bright_green().bold()
            )
        })
        .collect::<Vec<_>>()
        .join("│");
    println!(
        "{}",
        format!("║ {} ║", line).bright_cyan()
    );
}

pub fn print_bracket_line() {
    println!(
        "{}",
        "╰──────────────────────────────────────────────────────────────────────────────╯"
            .bright_green()
    );
}

pub fn print_success(msg: &str) {
    println!(
        "{} {}",
        format!("[{:.>3}]", "OK").bright_green().bold(),
        msg.bright_white()
    );
}

pub fn print_error(msg: &str) {
    eprintln!(
        "{} {}",
        format!("[{:.>5}]", "FAIL").bright_red().bold(),
        msg.bright_red()
    );
}

pub fn print_warning(msg: &str) {
    println!(
        "{} {}",
        format!("[{:.>4}]", "WARN").bright_yellow().bold(),
        msg.truecolor(255, 220, 150)
    );
}

pub fn print_info(msg: &str) {
    println!(
        "{} {}",
        format!("[{:.>4}]", "INFO").bright_cyan().bold(),
        msg.truecolor(200, 200, 220)
    );
}

pub fn print_debug(msg: &str) {
    println!(
        "{} {}",
        format!("[{:.>5}]", "DEBUG").truecolor(150, 150, 180),
        msg.truecolor(150, 150, 180)
    );
}

pub fn print_data(key: &str, value: &str) {
    println!(
        "  {} {} {}",
        key.bright_cyan(),
        "→".bright_green(),
        value.bright_white()
    );
}

pub fn print_table(headers: &[&str], rows: &[Vec<String>]) {
    if rows.is_empty() {
        println!("{}", "[ NO DATA ]".truecolor(100, 100, 120));
        return;
    }

    let mut col_widths: Vec<usize> = headers.iter().map(|h| h.len()).collect();
    for row in rows {
        for (i, cell) in row.iter().enumerate() {
            if i < col_widths.len() {
                col_widths[i] = col_widths[i].max(cell.len());
            }
        }
    }

    let top = format!(
        "┌{}┐",
        col_widths
            .iter()
            .map(|w| "─".repeat(w + 2))
            .collect::<Vec<_>>()
            .join("┬")
    );
    println!("{}", top.bright_green());

    let header_line: String = headers
        .iter()
        .enumerate()
        .map(|(i, h)| format!(" {:^width$} ", h.bright_cyan().bold(), width = col_widths[i]))
        .collect::<Vec<_>>()
        .join("│");
    println!("{}", format!("│{}│", header_line).bright_green());

    let sep = format!(
        "├{}┤",
        col_widths
            .iter()
            .map(|w| "─".repeat(w + 2))
            .collect::<Vec<_>>()
            .join("┼")
    );
    println!("{}", sep.bright_green());

    for row in rows {
        let line: String = row
            .iter()
            .enumerate()
            .map(|(i, c)| {
                let content = if i == 0 {
                    c.bright_white().to_string()
                } else if i == 1 {
                    c.truecolor(180, 220, 255).to_string()
                } else {
                    c.truecolor(180, 180, 200).to_string()
                };
                format!(" {:<width$} ", content, width = col_widths[i])
            })
            .collect::<Vec<_>>()
            .join("│");
        println!("{}", format!("│{}│", line).bright_green());
    }

    let bottom = format!(
        "└{}┘",
        col_widths
            .iter()
            .map(|w| "─".repeat(w + 2))
            .collect::<Vec<_>>()
            .join("┴")
    );
    println!("{}", bottom.bright_green());
}

pub fn print_alert_box(lines: &[&str]) {
    let width = lines.iter().map(|l| l.len()).max().unwrap_or(0) + 4;
    println!(
        "{}",
        format!("╔{}╗", "═".repeat(width)).bright_yellow()
    );
    for line in lines {
        println!(
            "{}",
            format!("║ {:width$} ║", line, width = width - 2).bright_yellow()
        );
    }
    println!(
        "{}",
        format!("╚{}╝", "═".repeat(width)).bright_yellow()
    );
}

pub fn print_progress_bar(label: &str, percent: f64, width: usize) {
    let filled = (percent * width as f64) as usize;
    let empty = width - filled;
    let bar = format!(
        "{}{}",
        "▓".repeat(filled).bright_cyan().to_string(),
        "░".repeat(empty).truecolor(80, 80, 100).to_string()
    );
    let pct = format!("{:5.1}%", percent * 100.0);
    println!(
        "  {} {} {}",
        label.truecolor(180, 180, 200),
        bar,
        pct.bright_green()
    );
}

pub fn print_separator() {
    println!("{}", "  ─────────────────────────────────────────────────────".bright_green());
}

pub fn print_json<T: serde::Serialize>(value: &T) {
    match serde_json::to_string_pretty(value) {
        Ok(json) => {
            for line in json.lines() {
                println!("{}", line.truecolor(150, 220, 150));
            }
        }
        Err(e) => print_error(&format!("Failed to serialize: {}", e)),
    }
}

pub fn print_agent_status(agents: &[(&str, &str, &str)]) {
    println!("{}", "  AGENT STATUS".bright_cyan().bold());
    println!("{}", "  ────────────────────────────────────────".bright_green());
    for (id, status, task) in agents {
        let icon = match *status {
            "running" => "●".bright_green().to_string(),
            "idle" => "○".truecolor(150, 150, 150).to_string(),
            "failed" => "●".bright_red().to_string(),
            "terminated" => "✕".truecolor(100, 100, 100).to_string(),
            _ => "?".truecolor(100, 100, 100).to_string(),
        };
        let status_color = match *status {
            "running" => status.bright_green(),
            "idle" => status.truecolor(150, 150, 150),
            "failed" => status.bright_red(),
            _ => status.truecolor(100, 100, 100),
        };
        println!(
            "  {} {:<10} {:<12} {}",
            icon,
            id.bright_white(),
            status_color,
            task.truecolor(180, 180, 200)
        );
    }
}

pub fn print_event_stream(events: &[(&str, &str, &str)]) {
    for (timestamp, source, msg) in events {
        println!(
            "  {} {:<5} {}",
            format!("[{}]", timestamp).truecolor(100, 200, 100),
            format!("[{:.>7}]", source).bright_cyan(),
            msg.truecolor(200, 200, 220)
        );
    }
}
