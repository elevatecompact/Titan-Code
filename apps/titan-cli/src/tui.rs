use anyhow::Result;
use crossterm::{
    event::{self, DisableMouseCapture, EnableMouseCapture, Event, KeyCode},
    execute,
    terminal::{disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen},
};
use ratatui::{
    backend::CrosstermBackend,
    layout::{Constraint, Direction, Layout, Rect},
    style::{Color, Modifier, Style},
    text::{Line, Span},
    widgets::{Block, BorderType, Borders, Gauge, List, ListItem, Paragraph, Row, Table, Tabs},
    Frame, Terminal,
};
use std::{collections::VecDeque, io, time::Duration};

const CYAN: Color = Color::Rgb(0, 200, 200);
const GREEN: Color = Color::Rgb(0, 220, 120);
const DARK_GREEN: Color = Color::Rgb(0, 60, 40);
const WHITE: Color = Color::Rgb(220, 220, 240);
const DIM: Color = Color::Rgb(100, 100, 120);
const RED: Color = Color::Rgb(255, 80, 80);
const YELLOW: Color = Color::Rgb(255, 200, 50);
const BG: Color = Color::Rgb(5, 8, 16);
const PANEL_BG: Color = Color::Rgb(8, 12, 24);
const BORDER: Color = Color::Rgb(0, 80, 60);

#[derive(Clone)]
pub struct EventEntry {
    pub timestamp: String,
    pub source: String,
    pub message: String,
}

#[derive(Clone)]
pub struct AgentEntry {
    pub id: String,
    pub agent_type: String,
    pub status: String,
    pub task: String,
}

pub struct AppData {
    pub system_status: String,
    pub uptime: String,
    pub agents: Vec<AgentEntry>,
    pub events: VecDeque<EventEntry>,
    pub cpu: f64,
    pub memory: f64,
    pub active_agents: usize,
    pub total_agents: usize,
    pub threats: usize,
    pub predictions: usize,
    pub projects: usize,
    pub events_per_sec: usize,
}

impl Default for AppData {
    fn default() -> Self {
        Self {
            system_status: "ONLINE".into(),
            uptime: "14d 06h 32m".into(),
            agents: vec![
                AgentEntry { id: "A-001".into(), agent_type: "Architect".into(), status: "running".into(), task: "System design analysis".into() },
                AgentEntry { id: "A-002".into(), agent_type: "Backend".into(), status: "running".into(), task: "API module generation".into() },
                AgentEntry { id: "A-003".into(), agent_type: "Frontend".into(), status: "idle".into(), task: "Awaiting task".into() },
                AgentEntry { id: "A-004".into(), agent_type: "Security".into(), status: "running".into(), task: "Vulnerability scan".into() },
                AgentEntry { id: "A-005".into(), agent_type: "DevOps".into(), status: "running".into(), task: "Deployment pipeline".into() },
                AgentEntry { id: "A-006".into(), agent_type: "Product".into(), status: "idle".into(), task: "Awaiting task".into() },
            ],
            events: {
                let mut q = VecDeque::new();
                q.push_back(EventEntry { timestamp: "14:32:01".into(), source: "SECURITY".into(), message: "Vulnerability scan complete — 3 findings".into() });
                q.push_back(EventEntry { timestamp: "14:28:45".into(), source: "BACKEND".into(), message: "API module generated successfully".into() });
                q.push_back(EventEntry { timestamp: "14:25:12".into(), source: "PREDICTION".into(), message: "Risk analysis updated — 7 predictions".into() });
                q.push_back(EventEntry { timestamp: "14:22:30".into(), source: "REALITY".into(), message: "Repository sync complete".into() });
                q.push_back(EventEntry { timestamp: "14:18:55".into(), source: "DEVOPS".into(), message: "Deployment pipeline green".into() });
                q.push_back(EventEntry { timestamp: "14:15:20".into(), source: "AGENT".into(), message: "Agent A-002 allocated 64MB memory".into() });
                q.push_back(EventEntry { timestamp: "14:12:40".into(), source: "GRAPH".into(), message: "3 hidden relationships discovered".into() });
                q
            },
            cpu: 0.28,
            memory: 0.42,
            active_agents: 4,
            total_agents: 6,
            threats: 3,
            predictions: 7,
            projects: 4,
            events_per_sec: 1247,
        }
    }
}

pub struct CommandCenter {
    data: AppData,
    scroll: usize,
    tab: usize,
    running: bool,
}

impl CommandCenter {
    pub fn new(data: AppData) -> Self {
        Self {
            data,
            scroll: 0,
            tab: 0,
            running: true,
        }
    }

    pub fn run(&mut self) -> Result<()> {
        enable_raw_mode()?;
        let mut stdout = io::stdout();
        execute!(stdout, EnterAlternateScreen, EnableMouseCapture)?;
        let backend = CrosstermBackend::new(stdout);
        let mut terminal = Terminal::new(backend)?;
        terminal.clear()?;

        self.running = true;
        let tick_rate = Duration::from_millis(100);

        while self.running {
            terminal.draw(|f| self.render(f))?;

            if event::poll(tick_rate)? {
                if let Event::Key(key) = event::read()? {
                    match key.code {
                        KeyCode::Char('q') | KeyCode::Esc => self.running = false,
                        KeyCode::Up => self.scroll = self.scroll.saturating_sub(1),
                        KeyCode::Down => self.scroll += 1,
                        KeyCode::Tab => self.tab = (self.tab + 1) % 3,
                        KeyCode::BackTab => self.tab = self.tab.saturating_sub(1),
                        _ => {}
                    }
                }
            }
        }

        disable_raw_mode()?;
        execute!(
            terminal.backend_mut(),
            LeaveAlternateScreen,
            DisableMouseCapture
        )?;
        terminal.show_cursor()?;

        Ok(())
    }

    fn render(&self, f: &mut Frame) {
        let size = f.size();
        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([
                Constraint::Length(5),
                Constraint::Length(3),
                Constraint::Min(1),
                Constraint::Length(3),
            ])
            .split(size);

        self.render_top_bar(f, chunks[0]);
        self.render_tab_bar(f, chunks[1]);
        self.render_main_panel(f, chunks[2]);
        self.render_bottom_bar(f, chunks[3]);
    }

    fn render_top_bar(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .borders(Borders::ALL)
            .border_type(BorderType::Double)
            .border_style(Style::default().fg(GREEN))
            .style(Style::default().bg(BG));

        let inner = block.inner(area);
        f.render_widget(block, area);

        let chunks = Layout::default()
            .direction(Direction::Horizontal)
            .constraints([
                Constraint::Length(42),
                Constraint::Min(10),
                Constraint::Length(38),
            ])
            .split(inner);

        let logo_lines = vec![
            Line::from(Span::styled(
                "  ╔═══╗ ████████╗██╗ ████████╗ █████╗ ███╗   ██╗     ██████╗ ██████╗ ██████╗ ███████╗",
                Style::default().fg(CYAN).add_modifier(Modifier::BOLD),
            )),
            Line::from(Span::styled(
                "  ╚═══╝ ╚══██╔══╝██║ ╚══██╔══╝██╔══██╗████╗  ██║    ██╔════╝██╔═══██╗██╔══██╗██╔════╝",
                Style::default().fg(GREEN).add_modifier(Modifier::BOLD),
            )),
        ];
        let logo = Paragraph::new(logo_lines).style(Style::default().bg(BG));
        f.render_widget(logo, chunks[0]);

        let metrics = vec![
            Line::from(Span::styled(
                format!("  STATUS: {}  ", self.data.system_status),
                Style::default().fg(GREEN).add_modifier(Modifier::BOLD),
            )),
            Line::from(Span::styled(
                format!("  UPTIME: {}  ", self.data.uptime),
                Style::default().fg(DIM),
            )),
        ];
        let metrics_p = Paragraph::new(metrics).style(Style::default().bg(BG));
        f.render_widget(metrics_p, chunks[1]);

        let stats = vec![
            Line::from(Span::styled(
                format!("  AGENTS: {}/{}", self.data.active_agents, self.data.total_agents),
                Style::default().fg(WHITE),
            )),
            Line::from(Span::styled(
                format!("  EVENTS: {} ev/s", self.data.events_per_sec),
                Style::default().fg(DIM),
            )),
        ];
        let stats_p = Paragraph::new(stats).style(Style::default().bg(BG));
        f.render_widget(stats_p, chunks[2]);
    }

    fn render_tab_bar(&self, f: &mut Frame, area: Rect) {
        let titles = vec!["  COMMAND CENTER  ", "  AGENT OVERVIEW  ", "  SYSTEM ANALYTICS  "];
        let tabs = Tabs::new(titles)
            .select(self.tab)
            .style(Style::default().bg(BG).fg(DIM))
            .highlight_style(
                Style::default()
                    .fg(CYAN)
                    .add_modifier(Modifier::BOLD | Modifier::UNDERLINED),
            )
            .divider(Span::styled(" │ ", Style::default().fg(DARK_GREEN)));
        let block = Block::default()
            .borders(Borders::ALL)
            .border_type(BorderType::Plain)
            .border_style(Style::default().fg(BORDER))
            .style(Style::default().bg(BG));
        f.render_widget(tabs.block(block), area);
    }

    fn render_main_panel(&self, f: &mut Frame, area: Rect) {
        match self.tab {
            0 => self.render_command_center(f, area),
            1 => self.render_agent_overview(f, area),
            2 => self.render_system_analytics(f, area),
            _ => {}
        }
    }

    fn render_command_center(&self, f: &mut Frame, area: Rect) {
        let chunks = Layout::default()
            .direction(Direction::Horizontal)
            .constraints([Constraint::Percentage(30), Constraint::Percentage(40), Constraint::Percentage(30)])
            .split(area);

        self.render_agent_panel(f, chunks[0]);
        self.render_event_stream(f, chunks[1]);
        self.render_metrics_panel(f, chunks[2]);
    }

    fn render_agent_panel(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .title(format!(" {} AGENTS ", "▸"))
            .borders(Borders::ALL)
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(CYAN))
            .style(Style::default().bg(PANEL_BG));

        let items: Vec<ListItem> = self
            .data
            .agents
            .iter()
            .map(|a| {
                let status_color = match a.status.as_str() {
                    "running" => GREEN,
                    "idle" => DIM,
                    "failed" => RED,
                    _ => DIM,
                };
                let status_dot = match a.status.as_str() {
                    "running" => "●",
                    _ => "○",
                };
                ListItem::new(vec![
                    Line::from(Span::styled(
                        format!(" {} {}", status_dot, a.agent_type),
                        Style::default().fg(status_color).add_modifier(Modifier::BOLD),
                    )),
                    Line::from(Span::styled(
                        format!("   {}", a.task),
                        Style::default().fg(DIM),
                    )),
                ])
            })
            .collect();

        let list = List::new(items)
            .block(block)
            .style(Style::default().bg(PANEL_BG))
            .highlight_style(Style::default().add_modifier(Modifier::ITALIC));

        f.render_widget(list, area);
    }

    fn render_event_stream(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .title(format!(" {} EVENT STREAM ", "▸"))
            .borders(Borders::ALL)
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(CYAN))
            .style(Style::default().bg(PANEL_BG));

        let items: Vec<ListItem> = self
            .data
            .events
            .iter()
            .rev()
            .map(|e| {
                let src_color = match e.source.as_str() {
                    "SECURITY" => RED,
                    "BACKEND" => Color::Rgb(100, 180, 255),
                    "PREDICTION" => YELLOW,
                    "REALITY" => GREEN,
                    "DEVOPS" => Color::Rgb(180, 100, 255),
                    _ => DIM,
                };
                ListItem::new(vec![Line::from(vec![
                    Span::styled(
                        format!("[{}]", e.timestamp),
                        Style::default().fg(Color::Rgb(60, 160, 60)),
                    ),
                    Span::raw(" "),
                    Span::styled(
                        format!("[{:.>7}]", e.source),
                        Style::default().fg(src_color).add_modifier(Modifier::BOLD),
                    ),
                    Span::raw(" "),
                    Span::styled(&e.message, Style::default().fg(WHITE)),
                ])])
            })
            .collect();

        let list = List::new(items).block(block).style(Style::default().bg(PANEL_BG));
        f.render_widget(list, area);
    }

    fn render_metrics_panel(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .title(format!(" {} SYSTEM METRICS ", "▸"))
            .borders(Borders::ALL)
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(CYAN))
            .style(Style::default().bg(PANEL_BG));

        let lines = vec![
            Line::from(Span::styled(" CPU USAGE", Style::default().fg(DIM))),
            Line::from(""),
            Line::from(Span::styled(
                format!("  {} {:.0}%", gauge_str(self.data.cpu), self.data.cpu * 100.0),
                Style::default().fg(CYAN),
            )),
            Line::from(""),
            Line::from(Span::styled(" MEMORY USAGE", Style::default().fg(DIM))),
            Line::from(""),
            Line::from(Span::styled(
                format!("  {} {:.0}%", gauge_str(self.data.memory), self.data.memory * 100.0),
                Style::default().fg(GREEN),
            )),
            Line::from(""),
            Line::from(Span::styled(" AGENTS", Style::default().fg(DIM))),
            Line::from(""),
            Line::from(Span::styled(
                format!(
                    "  {} {} / {} ACTIVE",
                    gauge_str(self.data.active_agents as f64 / self.data.total_agents as f64),
                    self.data.active_agents,
                    self.data.total_agents
                ),
                Style::default().fg(WHITE),
            )),
            Line::from(""),
            Line::from(Span::styled(" PREDICTIONS", Style::default().fg(DIM))),
            Line::from(""),
            Line::from(Span::styled(
                format!("  {} {}", gauge_str(self.data.predictions as f64 / 10.0), self.data.predictions),
                Style::default().fg(YELLOW),
            )),
            Line::from(""),
            Line::from(Span::styled(" THREATS", Style::default().fg(DIM))),
            Line::from(""),
            Line::from(Span::styled(
                format!("  {} {} DETECTED", gauge_str(self.data.threats as f64 / 5.0), self.data.threats),
                Style::default().fg(RED),
            )),
        ];

        let gauge_block_inner = block.inner(area);
        f.render_widget(block, area);

        let gauge_area = Rect::new(
            gauge_block_inner.x + 1,
            gauge_block_inner.y + 1,
            gauge_block_inner.width.saturating_sub(2),
            3,
        );
        let gauge = Gauge::default()
            .block(Block::default())
            .gauge_style(Style::default().fg(CYAN).bg(DARK_GREEN))
            .percent((self.data.cpu * 100.0) as u16);
        f.render_widget(gauge, gauge_area);

        let mem_gauge_area = Rect::new(
            gauge_block_inner.x + 1,
            gauge_block_inner.y + 5,
            gauge_block_inner.width.saturating_sub(2),
            3,
        );
        let mem_gauge = Gauge::default()
            .block(Block::default())
            .gauge_style(Style::default().fg(GREEN).bg(DARK_GREEN))
            .percent((self.data.memory * 100.0) as u16);
        f.render_widget(mem_gauge, mem_gauge_area);

        let p = Paragraph::new(lines).style(Style::default().bg(PANEL_BG));
        f.render_widget(p, gauge_block_inner);
    }

    fn render_agent_overview(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .title(format!(" {} AGENT SWARM STATUS ", "▸"))
            .borders(Borders::ALL)
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(CYAN))
            .style(Style::default().bg(PANEL_BG));

        let rows: Vec<Row> = self
            .data
            .agents
            .iter()
            .map(|a| {
                let status_style = match a.status.as_str() {
                    "running" => Style::default().fg(GREEN),
                    "idle" => Style::default().fg(DIM),
                    _ => Style::default().fg(RED),
                };
                Row::new(vec![
                    a.id.clone(),
                    a.agent_type.clone(),
                    a.status.clone(),
                    a.task.clone(),
                ])
                .style(status_style)
            })
            .collect();

        let header_row = Row::new(vec!["ID", "TYPE", "STATUS", "TASK"])
            .style(Style::default().fg(CYAN).add_modifier(Modifier::BOLD))
            .bottom_margin(0);

        let table = Table::new(
            rows,
            [
                Constraint::Length(8),
                Constraint::Length(12),
                Constraint::Length(10),
                Constraint::Min(20),
            ],
        )
        .header(header_row)
        .block(block)
        .style(Style::default().bg(PANEL_BG));

        f.render_widget(table, area);
    }

    fn render_system_analytics(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .title(format!(" {} SYSTEM ANALYTICS ", "▸"))
            .borders(Borders::ALL)
            .border_type(BorderType::Rounded)
            .border_style(Style::default().fg(CYAN))
            .style(Style::default().bg(PANEL_BG));

        let chunks = Layout::default()
            .direction(Direction::Vertical)
            .constraints([Constraint::Length(3), Constraint::Min(1)])
            .split(block.inner(area));

        f.render_widget(block, area);

        let items = vec![
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  SYSTEM STATUS    {}  ONLINE", "▸", "●"),
                Style::default().fg(GREEN),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  ACTIVE AGENTS    {}  {}/{}", "▸", "●", self.data.active_agents, self.data.total_agents),
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  PROJECTS         {}  {}", "▸", "●", self.data.projects),
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  PREDICTIONS      {}  {} ACTIVE", "▸", "●", self.data.predictions),
                Style::default().fg(YELLOW),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  THREATS          {}  {} DETECTED", "▸", "●", self.data.threats),
                Style::default().fg(RED),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  EVENTS/SEC       {}  {}", "▸", "●", self.data.events_per_sec),
                Style::default().fg(CYAN),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                format!("  {}  UPTIME           {}  {}", "▸", "●", self.data.uptime),
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from("")]),
            ListItem::new(vec![Line::from(Span::styled(
                "  SWARM HIERARCHY",
                Style::default().fg(CYAN).add_modifier(Modifier::BOLD),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  CEO Agent",
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  ├── CTO Agent",
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │   ├── Engineering Director",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │   │   ├── Architect Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │   │   ├── Backend Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │   │   ├── Frontend Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │   │   └── QA Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │   └── Security Director",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │       ├── Security Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  │       └── Compliance Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  ├── Product Agent",
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  ├── Research Agent",
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "  └── Venture Director",
                Style::default().fg(WHITE),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "      ├── Market Agent",
                Style::default().fg(DIM),
            ))]),
            ListItem::new(vec![Line::from(Span::styled(
                "      └── Finance Agent",
                Style::default().fg(DIM),
            ))]),
        ];

        let list = List::new(items).style(Style::default().bg(PANEL_BG));
        f.render_widget(list, chunks[1]);
    }

    fn render_bottom_bar(&self, f: &mut Frame, area: Rect) {
        let block = Block::default()
            .borders(Borders::ALL)
            .border_type(BorderType::Plain)
            .border_style(Style::default().fg(BORDER))
            .style(Style::default().bg(BG));

        let text = vec![Line::from(vec![
            Span::styled("  [Tab]", Style::default().fg(CYAN).add_modifier(Modifier::BOLD)),
            Span::styled(" Switch Panel ", Style::default().fg(DIM)),
            Span::styled("[↑/↓]", Style::default().fg(CYAN).add_modifier(Modifier::BOLD)),
            Span::styled(" Scroll ", Style::default().fg(DIM)),
            Span::styled("[Q/Esc]", Style::default().fg(CYAN).add_modifier(Modifier::BOLD)),
            Span::styled(" Exit ", Style::default().fg(DIM)),
            Span::styled("│", Style::default().fg(DARK_GREEN)),
            Span::styled(" TITAN CODE v1.0.0 ", Style::default().fg(GREEN)),
            Span::styled("—", Style::default().fg(DIM)),
            Span::styled(" Software Reality Operating System", Style::default().fg(DIM)),
        ])];
 
        let p = Paragraph::new(text).block(block).style(Style::default().bg(BG));
        f.render_widget(p, area);
    }
}

fn gauge_str(percent: f64) -> String {
    let filled = (percent * 10.0) as usize;
    let empty = 10 - filled;
    format!(
        "{}",
        "▓".repeat(filled) + &"░".repeat(empty)
    )
}
