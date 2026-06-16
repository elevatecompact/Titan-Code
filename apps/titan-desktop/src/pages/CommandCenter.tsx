import { Terminal } from 'lucide-react';

export function CommandCenter() {
  const commands = [
    { cmd: 'titan analyze', desc: 'Analyze current project' },
    { cmd: 'titan build', desc: 'Build software autonomously' },
    { cmd: 'titan predict', desc: 'Predict risks and outcomes' },
    { cmd: 'titan simulate', desc: 'Run future simulations' },
    { cmd: 'titan deploy', desc: 'Deploy systems' },
    { cmd: 'titan secure', desc: 'Run security audits' },
    { cmd: 'titan graph', desc: 'Display reality graph' },
    { cmd: 'titan agents list', desc: 'List active agents' },
    { cmd: 'titan agents spawn', desc: 'Spawn new agent' },
    { cmd: 'titan ownership', desc: 'View ownership records' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Command Center</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        Mission control interface
      </p>

      <div style={{
        background: '#000',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: 20,
        fontFamily: 'monospace',
        fontSize: 13,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, color: 'var(--accent-secondary)' }}>
          <Terminal size={16} />
          <span>Titan Code CLI — Interactive Terminal</span>
        </div>

        <div style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
          <p>$ titan —version</p>
          <p style={{ color: 'var(--accent-secondary)', marginBottom: 16 }}>Titan Code v1.0.0 — Software Reality OS</p>

          <p>$ titan status</p>
          <p style={{ color: 'var(--accent-secondary)', marginBottom: 16 }}>
            System: Operational | Agents: 6 | Projects: 4 | Threats: 3
          </p>

          <p>$ titan help</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>
            Available commands:
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {commands.map((c) => (
            <div key={c.cmd} style={{ display: 'flex', gap: 12, padding: '4px 0' }}>
              <span style={{ color: 'var(--accent-primary)', minWidth: 200 }}>{c.cmd}</span>
              <span style={{ color: 'var(--text-muted)' }}>{c.desc}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-secondary)' }}>
          <span>$</span>
          <span style={{ background: 'var(--bg-hover)', padding: '4px 8px', borderRadius: 4, minWidth: 200, color: '#fff' }}>
            _
          </span>
        </div>
      </div>
    </div>
  );
}
