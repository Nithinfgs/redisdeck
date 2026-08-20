import React, { useState } from 'react';
import { CommandLog } from '../../types/redis';
import { Terminal, Play } from 'lucide-react';

interface Props {
  logs: CommandLog[];
  onRunCmd: (cmd: string) => Promise<string>;
}

export const RedisConsole: React.FC<Props> = ({ logs, onRunCmd }) => {
  const [commandStr, setCommandStr] = useState('SET local:counter "42"');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandStr) return;
    setLoading(true);
    try {
      const out = await onRunCmd(commandStr);
      setOutput(out);
      setCommandStr('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <h4 style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <Terminal size={14} color="var(--accent-blue)" /> Interactive Redis Terminal
        </h4>
        <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          Execute simulated Redis CLI queries directly on SQLite cache
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10 }}>
        <input
          type="text"
          placeholder="SET key_name value"
          value={commandStr}
          onChange={(e) => setCommandStr(e.target.value)}
          required
          style={{ flex: 1, background: '#0F172A', border: '1px solid var(--border-color)', borderRadius: 6, padding: '8px 10px', color: 'var(--accent-emerald)', fontSize: 11, fontFamily: 'var(--font-mono)', outline: 'none' }}
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          <Play size={12} /> {loading ? 'Running...' : 'Execute'}
        </button>
      </form>

      {output && (
        <div style={{ background: '#0F172A', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: 12 }}>
          <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', borderBottom: '1px solid var(--border-color)', paddingBottom: 4, display: 'block', marginBottom: 6 }}>
            Command Output
          </span>
          <pre style={{ margin: 0, fontSize: 10, fontFamily: 'var(--font-mono)', color: '#fff', overflowX: 'auto' }}>
            {output}
          </pre>
        </div>
      )}

      {/* Terminal log history */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 10 }}>
        <span style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', display: 'block', fontWeight: 700, marginBottom: 6 }}>
          Command History Logs ({logs.length})
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 100, overflowY: 'auto' }}>
          {logs.map((log) => (
            <div key={log.id} style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
              <span>➔ {log.commandStr}</span>
              <span style={{ color: log.status === 'OK' ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>{log.status}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
