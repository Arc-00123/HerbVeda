import React from 'react';
import Link from 'next/link';
import { Home, MessageSquare, AlertCircle, BarChart2, Settings, Users } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Complaints', icon: MessageSquare, path: '/complaints' },
    { name: 'Analytics', icon: BarChart2, path: '/analytics' },
    { name: 'Customers', icon: Users, path: '/customers' },
    { name: 'Escalations', icon: AlertCircle, path: '/escalations' },
  ];

  return (
    <aside className="glass-panel flex-col justify-between" style={{ width: '260px', height: '100vh', position: 'fixed', left: 0, top: 0, padding: '1.5rem', borderRadius: 0, borderRight: '1px solid var(--border-color)', borderTop: 'none', borderBottom: 'none', borderLeft: 'none' }}>
      <div>
        <div className="flex items-center gap-2" style={{ marginBottom: '2.5rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#000', fontWeight: 'bold', fontSize: '1.2rem' }}>C</span>
          </div>
          <h1 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>CommDash</h1>
        </div>

        <nav className="flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.name} href={item.path} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--border-radius-md)', color: 'var(--text-secondary)', transition: 'all 0.2s ease', textDecoration: 'none' }}>
                <Icon size={20} />
                <span className="font-semibold">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <Link href="/settings" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: 'var(--border-radius-md)', color: 'var(--text-secondary)' }}>
          <Settings size={20} />
          <span className="font-semibold">Settings</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
