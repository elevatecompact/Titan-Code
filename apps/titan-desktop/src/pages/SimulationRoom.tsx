import { FlaskConical, Play } from 'lucide-react';

export function SimulationRoom() {
  const simulations = [
    { name: 'Deployment Simulation', type: 'deployment', futures: 5, status: 'Ready' },
    { name: 'Market Expansion', type: 'market', futures: 8, status: 'Ready' },
    { name: 'Security Audit', type: 'security', futures: 3, status: 'Completed' },
    { name: 'Architecture Migration', type: 'architecture', futures: 6, status: 'Ready' },
    { name: 'Financial Projection', type: 'financial', futures: 4, status: 'Ready' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Simulation Room</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        Future scenario explorer
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {simulations.map((s) => (
          <div key={s.name} style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            padding: 20,
            border: '1px solid var(--border-color)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <FlaskConical size={18} color="var(--accent-secondary)" />
                  <span style={{ fontSize: 16, fontWeight: 600 }}>{s.name}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>
                  Type: {s.type} | Futures: {s.futures}
                </p>
                <span style={{
                  fontSize: 11, padding: '2px 8px', borderRadius: 4,
                  background: s.status === 'Completed' ? 'rgba(0,212,170,0.15)' : 'rgba(108,99,255,0.15)',
                  color: s.status === 'Completed' ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                }}>
                  {s.status}
                </span>
              </div>
              <button style={{
                background: s.status === 'Completed' ? 'var(--bg-hover)' : 'var(--accent-primary)',
                color: '#fff', border: 'none', padding: '8px 16px',
                borderRadius: 'var(--radius)', cursor: s.status === 'Completed' ? 'not-allowed' : 'pointer',
                fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6,
                opacity: s.status === 'Completed' ? 0.5 : 1,
              }}>
                <Play size={14} /> Run
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 24,
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: 20,
        border: '1px solid var(--border-color)',
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Latest Simulation Results</h2>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Alpha-1', 'Alpha-2', 'Alpha-3'].map((f, i) => (
            <div key={f} style={{ flex: 1, textAlign: 'center', padding: 16, background: 'var(--bg-secondary)', borderRadius: 'var(--radius)' }}>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>{f}</p>
              <p style={{ fontSize: 24, fontWeight: 700, color: i === 0 ? 'var(--accent-secondary)' : i === 1 ? 'var(--accent-warning)' : 'var(--accent-danger)' }}>
                {(85 - i * 15)}%
              </p>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Probability</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
