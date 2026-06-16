import { ScrollText, ShieldCheck, Fingerprint } from 'lucide-react';

export function OwnershipVault() {
  const records = [
    { project: 'titan-core', creator: 'Titan Labs', created: '2026-01-10', license: 'Proprietary', signature: '0x7a3f...d91e' },
    { project: 'reality-engine', creator: 'Titan Labs', created: '2026-02-15', license: 'Proprietary', signature: '0x8b4c...e2f3' },
    { project: 'swarm-engine', creator: 'Titan Labs', created: '2026-03-01', license: 'Proprietary', signature: '0x9c5d...f3a4' },
    { project: 'titan-desktop', creator: 'Titan Labs', created: '2026-04-20', license: 'Proprietary', signature: '0xad6e...04b5' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Ownership Vault</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        Ownership and intellectual property management
      </p>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        {[
          { icon: ScrollText, label: 'Total Records', value: '4' },
          { icon: ShieldCheck, label: 'Signed', value: '4/4' },
          { icon: Fingerprint, label: 'Blockchain Anchored', value: '4' },
        ].map((s) => (
          <div key={s.label} style={{
            flex: 1, background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
            padding: 16, border: '1px solid var(--border-color)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <s.icon size={24} color="var(--accent-primary)" />
            <div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.label}</p>
              <p style={{ fontSize: 20, fontWeight: 700 }}>{s.value}</p>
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
              {['Project', 'Creator', 'Created', 'License', 'Signature'].map((h) => (
                <th key={h} style={{
                  textAlign: 'left', padding: '12px 16px',
                  fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.project} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 16px', fontSize: 14, fontWeight: 500 }}>{r.project}</td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>{r.creator}</td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>{r.created}</td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>{r.license}</td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{r.signature}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
