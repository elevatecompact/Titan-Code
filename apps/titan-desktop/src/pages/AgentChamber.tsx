import { useStore } from '../store';
import { Bot, Play, Square, Eye } from 'lucide-react';

export function AgentChamber() {
  const { agents } = useStore();

  const agentIcons: Record<string, string> = {
    Architect: '#6c63ff',
    Backend: '#1e90ff',
    Frontend: '#00d4aa',
    Security: '#ff4757',
    DevOps: '#a855f7',
    Product: '#ffa502',
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Agent Chamber</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            Live view of autonomous AI agents
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{
            background: 'var(--accent-primary)', color: '#fff', border: 'none',
            padding: '8px 16px', borderRadius: 'var(--radius)', cursor: 'pointer',
            fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <Bot size={16} /> Spawn Agent
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {agents.map((a) => (
          <div key={a.id} style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            padding: 16,
            border: '1px solid var(--border-color)',
            display: 'flex', alignItems: 'center', gap: 16,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 'var(--radius)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `${agentIcons[a.type] || 'var(--text-muted)'}20`,
            }}>
              <Bot size={20} color={agentIcons[a.type] || 'var(--text-muted)'} />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{a.type}</span>
                <span style={{
                  fontSize: 11, padding: '2px 8px', borderRadius: 4,
                  background: a.status === 'running' ? 'rgba(0,212,170,0.15)' : 'rgba(104,104,160,0.15)',
                  color: a.status === 'running' ? 'var(--accent-secondary)' : 'var(--text-muted)',
                }}>
                  {a.status}
                </span>
              </div>
              {a.task && (
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Task: {a.task}
                </p>
              )}
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                ID: {a.id} | Uptime: {a.uptime}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{
                background: 'transparent', border: '1px solid var(--border-color)',
                padding: '6px 12px', borderRadius: 'var(--radius)', cursor: 'pointer',
                color: 'var(--text-secondary)', fontSize: 12,
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <Eye size={14} /> Inspect
              </button>
              {a.status === 'running' ? (
                <button style={{
                  background: 'transparent', border: '1px solid var(--accent-danger)',
                  padding: '6px 12px', borderRadius: 'var(--radius)', cursor: 'pointer',
                  color: 'var(--accent-danger)', fontSize: 12,
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <Square size={14} /> Terminate
                </button>
              ) : (
                <button style={{
                  background: 'transparent', border: '1px solid var(--accent-secondary)',
                  padding: '6px 12px', borderRadius: 'var(--radius)', cursor: 'pointer',
                  color: 'var(--accent-secondary)', fontSize: 12,
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <Play size={14} /> Resume
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 16,
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: 20,
        border: '1px solid var(--border-color)',
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Swarm Hierarchy</h2>
        <pre style={{
          fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8,
          fontFamily: 'monospace',
        }}>
{`CEO Agent
├── CTO Agent
│   ├── Engineering Director
│   │   ├── Architect Agent
│   │   ├── Backend Agent
│   │   ├── Frontend Agent
│   │   └── QA Agent
│   └── Security Director
│       ├── Security Agent
│       └── Compliance Agent
├── Product Agent
├── Research Agent
└── Venture Director
    ├── Market Agent
    └── Finance Agent`}
        </pre>
      </div>
    </div>
  );
}
