import { useStore } from '../store';
import { Bot, AlertTriangle, FlaskConical, FolderGit2, Activity, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const { agents, activeAgentCount, predictions, threatCount, projectCount, uptime, eventsPerSecond } = useStore();

  const stats = [
    { label: 'Active Agents', value: activeAgentCount, total: agents.length, icon: Bot, color: 'var(--accent-primary)' },
    { label: 'Threats Detected', value: threatCount, icon: AlertTriangle, color: 'var(--accent-danger)' },
    { label: 'Simulations Queued', value: 5, icon: FlaskConical, color: 'var(--accent-secondary)' },
    { label: 'Projects', value: projectCount, icon: FolderGit2, color: 'var(--accent-info)' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        System overview and real-time intelligence
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {stats.map((s) => (
          <div key={s.label} style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            padding: 20,
            border: '1px solid var(--border-color)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 8 }}>{s.label}</p>
                <p style={{ fontSize: 32, fontWeight: 700 }}>
                  {s.value}
                  {'total' in s ? <span style={{ fontSize: 16, color: 'var(--text-muted)', fontWeight: 400 }}> / {s.total}</span> : null}
                </p>
              </div>
              <s.icon size={24} color={s.color} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          padding: 20,
          border: '1px solid var(--border-color)',
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Active Agents</h2>
          {agents.slice(0, 4).map((a) => (
            <div key={a.id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '8px 0', borderBottom: '1px solid var(--border-color)',
            }}>
              <div>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{a.type}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>{a.task}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: a.status === 'running' ? 'var(--accent-secondary)' : 'var(--text-muted)',
                }} />
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{a.uptime}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          padding: 20,
          border: '1px solid var(--border-color)',
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Active Predictions</h2>
          {predictions.map((p) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '8px 0', borderBottom: '1px solid var(--border-color)',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 'var(--radius)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: p.impact === 'critical' ? 'rgba(255,71,87,0.15)' : 'rgba(255,165,2,0.15)',
              }}>
                <TrendingUp size={16} color={p.impact === 'critical' ? 'var(--accent-danger)' : 'var(--accent-warning)'} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500 }}>{p.description}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {(p.probability * 100).toFixed(0)}% probability
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 16,
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: 20,
        border: '1px solid var(--border-color)',
        display: 'flex', gap: 32,
      }}>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 12 }}>System Uptime</p>
          <p style={{ fontSize: 18, fontWeight: 600 }}>{uptime}</p>
        </div>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 12 }}>Events/sec</p>
          <p style={{ fontSize: 18, fontWeight: 600 }}>{eventsPerSecond.toLocaleString()}</p>
        </div>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 12 }}>System Status</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-secondary)' }} />
            <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--accent-secondary)' }}>Operational</p>
          </div>
        </div>
      </div>
    </div>
  );
}
