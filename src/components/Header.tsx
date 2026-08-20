import React from 'react';
import { RefreshCw, Play, Github } from 'lucide-react';

interface Props {
  dbConnection: boolean;
  onRefresh: () => void;
}

export const Header: React.FC<Props> = ({ dbConnection, onRefresh }) => {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">🗃️</div>
        <div>
          <span className="brand-title">RedisDeck</span>
        </div>
        <span className="brand-badge">Key Scope</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* DB status indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: dbConnection ? 'var(--accent-emerald)' : 'var(--accent-rose)', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 10px', borderRadius: 12, border: '1px solid rgba(16, 185, 129, 0.3)', fontWeight: 600 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: dbConnection ? 'var(--accent-emerald)' : 'var(--accent-rose)' }} />
          <span>SQLite Database: Connected</span>
        </div>

        <button className="btn-secondary" onClick={onRefresh} style={{ padding: '6px 12px' }}>
          <RefreshCw size={12} /> Sync Server
        </button>

        <a
          href="https://github.com/Nithinfgs/redisdeck"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ textDecoration: 'none' }}
        >
          <Github size={14} /> GitHub
        </a>
      </div>
    </header>
  );
};
