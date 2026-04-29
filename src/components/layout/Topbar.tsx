import React from 'react';
import { Bell, Search, User } from 'lucide-react';

const Topbar = () => {
    return (
        <header className="glass-panel flex items-center justify-between" style={{ height: '70px', padding: '0 2rem', position: 'sticky', top: 0, zIndex: 10, borderRadius: 0, borderLeft: 'none', borderTop: 'none', borderRight: 'none', backgroundColor: 'rgba(22, 27, 34, 0.85)' }}>
            <div className="flex items-center" style={{ flex: 1 }}>
                <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search complaints, customers, or tickets..."
                        style={{ width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '20px', border: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.2)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="btn" style={{ background: 'transparent', padding: '0.5rem', borderRadius: '50%', position: 'relative' }}>
                    <Bell size={20} />
                    <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', backgroundColor: 'var(--color-critical)', borderRadius: '50%' }}></span>
                </button>

                <div className="flex items-center gap-2" style={{ borderLeft: '1px solid var(--border-color)', paddingLeft: '1rem', marginLeft: '0.5rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyItems: 'center', overflow: 'hidden' }}>
                        <User size={20} style={{ margin: 'auto', color: 'var(--text-secondary)' }} />
                    </div>
                    <div className="flex-col" style={{ gap: '2px' }}>
                        <span className="text-sm font-semibold" style={{ lineHeight: 1 }}>Agent Smith</span>
                        <span className="text-xs text-muted" style={{ lineHeight: 1 }}>Support Lead</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
