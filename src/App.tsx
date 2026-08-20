import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KeyExplorer } from './components/Dashboard/KeyExplorer';
import { RedisConsole } from './components/Dashboard/RedisConsole';
import { MemoryProfiler } from './components/Dashboard/MemoryProfiler';
import { RedisKey, CommandLog } from './types/redis';
import { Terminal, Shield, RefreshCw } from 'lucide-react';

export default function App() {
  const [keys, setKeys] = useState<RedisKey[]>([]);
  const [logs, setLogs] = useState<CommandLog[]>([]);
  const [dbConnection, setDbConnection] = useState(true);

  const fetchKeysAndLogs = async () => {
    try {
      const resKeys = await fetch('/api/keys');
      if (!resKeys.ok) throw new Error('Failed to fetch Redis keys list.');
      const dataKeys = await resKeys.json();
      setKeys(dataKeys);

      const resLogs = await fetch('/api/logs');
      if (!resLogs.ok) throw new Error('Failed to fetch command execution logs.');
      const dataLogs = await resLogs.json();
      setLogs(dataLogs);

      setDbConnection(true);
    } catch (err) {
      console.error(err);
      setDbConnection(false);
    }
  };

  useEffect(() => {
    fetchKeysAndLogs();
  }, []);

  const handleAddKey = async (keyName: string, keyType: string, keyValue: string, ttlSeconds: number) => {
    try {
      const res = await fetch('/api/key/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyName, keyType, keyValue, ttlSeconds })
      });
      if (res.ok) {
        await fetchKeysAndLogs();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteKey = async (id: string) => {
    try {
      const res = await fetch('/api/key/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        await fetchKeysAndLogs();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunCommand = async (commandStr: string): Promise<string> => {
    try {
      const res = await fetch('/api/command/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commandStr })
      });
      if (!res.ok) throw new Error('Failed to execute terminal query.');
      const data = await res.json();
      await fetchKeysAndLogs();
      return data.output || data.status;
    } catch (err: any) {
      return `ERR: ${err?.message || String(err)}`;
    }
  };

  const handleReset = async () => {
    try {
      const res = await fetch('/api/reset', { method: 'POST' });
      if (res.ok) {
        await fetchKeysAndLogs();
        alert('Database variables reset successfully.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app-shell">
      <Header dbConnection={dbConnection} onRefresh={fetchKeysAndLogs} />

      <div className="main-workspace">
        
        {/* Left Side: Keys card explorer grids */}
        <main className="explorer-pane">
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>
              Redis Database Workspace Explorer
            </h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Inspect namespaces keys, verify values TTL, and track memory footprints
            </p>
          </div>

          <MemoryProfiler keys={keys} />

          <KeyExplorer
            keys={keys}
            onAdd={handleAddKey}
            onDelete={handleDeleteKey}
          />
        </main>

        {/* Right Side: Command line terminal and details */}
        <aside className="config-pane">
          <RedisConsole
            logs={logs}
            onRunCmd={handleRunCommand}
          />

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 16, marginTop: 'auto' }}>
            <button className="btn-secondary" onClick={handleReset} style={{ width: '100%', justifyContent: 'center' }}>
              Reset Cache DB Keys
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}
