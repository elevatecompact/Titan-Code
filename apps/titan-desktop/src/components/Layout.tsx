import { Outlet, NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Share2, Bot, FlaskConical, Shield, ScrollText, Terminal, Activity,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/graph', icon: Share2, label: 'Reality Graph' },
  { to: '/agents', icon: Bot, label: 'Agent Chamber' },
  { to: '/simulations', icon: FlaskConical, label: 'Simulation Room' },
  { to: '/ownership', icon: ScrollText, label: 'Ownership Vault' },
  { to: '/security', icon: Shield, label: 'Security Center' },
  { to: '/command', icon: Terminal, label: 'Command Center' },
];

export function Layout() {
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <Sidebar />
      <main style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
        <Outlet />
      </main>
    </div>
  );
}

function Sidebar() {
  return (
    <nav style={{
      width: 240,
      background: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 0',
    }}>
      <div style={{ padding: '0 16px 24px', borderBottom: '1px solid var(--border-color)', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Activity color="var(--accent-primary)" size={24} />
          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>Titan Code</span>
        </div>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, display: 'block' }}>
          Software Reality OS v1.0.0
        </span>
      </div>

      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 16px',
            color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
            background: isActive ? 'var(--bg-hover)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--accent-primary)' : '3px solid transparent',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: isActive ? 600 : 400,
            transition: 'all 0.15s',
          })}
        >
          <item.icon size={18} />
          {item.label}
        </NavLink>
      ))}

      <div style={{ marginTop: 'auto', padding: '16px', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-muted)' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-secondary)' }} />
          System Operational
        </div>
      </div>
    </nav>
  );
}
