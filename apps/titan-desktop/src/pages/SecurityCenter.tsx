import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';

export function SecurityCenter() {
  const findings = [
    { severity: 'critical', title: 'SQL Injection in user search endpoint', file: 'src/api/users.rs:45', fix: 'Use parameterized queries' },
    { severity: 'high', title: 'Hardcoded AWS secret key', file: 'config/deploy.yml:12', fix: 'Move to vault' },
    { severity: 'high', title: 'Outdated dependency: lodash 4.17.15', file: 'package.json', fix: 'Update to 4.17.21' },
    { severity: 'medium', title: 'Missing CORS headers', file: 'src/middleware/cors.rs', fix: 'Add CORS middleware' },
  ];

  const severityColors: Record<string, string> = {
    critical: 'var(--accent-danger)',
    high: 'var(--accent-warning)',
    medium: 'var(--accent-info)',
    low: 'var(--text-muted)',
  };

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Security Center</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        Threat analysis and response
      </p>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        {[
          { icon: Shield, label: 'Scans Today', value: '12' },
          { icon: AlertTriangle, label: 'Open Findings', value: '6', color: 'var(--accent-danger)' },
          { icon: CheckCircle, label: 'Resolved', value: '24', color: 'var(--accent-secondary)' },
        ].map((s) => (
          <div key={s.label} style={{
            flex: 1, background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
            padding: 16, border: '1px solid var(--border-color)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <s.icon size={24} color={s.color || 'var(--accent-primary)'} />
            <div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.label}</p>
              <p style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {['Severity', 'Finding', 'Location', 'Fix'].map((h) => (
                <th key={h} style={{
                  textAlign: 'left', padding: '12px 16px',
                  fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {findings.map((f) => (
              <tr key={f.title} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    fontSize: 11, padding: '2px 8px', borderRadius: 4, fontWeight: 600,
                    background: `${severityColors[f.severity]}20`,
                    color: severityColors[f.severity],
                    textTransform: 'uppercase',
                  }}>
                    {f.severity}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 14 }}>{f.title}</td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{f.file}</td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>{f.fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
