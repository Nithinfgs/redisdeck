import React, { useState } from 'react';
import { RedisKey } from '../../types/redis';
import { Key, Trash2, Plus, Eye, EyeOff, Hash } from 'lucide-react';

interface Props {
  keys: RedisKey[];
  onAdd: (keyName: string, keyType: string, keyValue: string, ttlSeconds: number) => void;
  onDelete: (id: string) => void;
}

export const KeyExplorer: React.FC<Props> = ({ keys, onAdd, onDelete }) => {
  const [newKeyName, setNewKeyName] = useState('user:1001:profile');
  const [newKeyType, setNewKeyType] = useState('string');
  const [newKeyValue, setNewKeyValue] = useState('{"id":1001,"status":"active"}');
  const [newTtl, setNewTtl] = useState(-1);
  const [revealMap, setRevealMap] = useState<Record<string, boolean>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName || !newKeyValue) return;
    onAdd(newKeyName, newKeyType, newKeyValue, newTtl);
    setNewKeyName('');
    setNewKeyValue('');
  };

  const toggleReveal = (id: string) => {
    setRevealMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      
      {/* Key registry lists table */}
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 20 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-dim)', textAlign: 'left' }}>
              <th style={{ padding: 8 }}>Key Name</th>
              <th style={{ padding: 8 }}>Type</th>
              <th style={{ padding: 8 }}>Payload Value</th>
              <th style={{ padding: 8 }}>TTL</th>
              <th style={{ padding: 8 }}>Size</th>
              <th style={{ padding: 8, textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {keys.map((key) => {
              const isRevealed = revealMap[key.id];
              let typeClass = 'type-string';
              if (key.keyType === 'hash') typeClass = 'type-hash';
              if (key.keyType === 'list') typeClass = 'type-list';

              return (
                <tr
                  key={key.id}
                  style={{ borderBottom: '1px solid var(--border-color)' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.01)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: 8, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-main)' }}>
                    {key.keyName}
                  </td>
                  <td style={{ padding: 8 }}>
                    <span className={typeClass}>{key.keyType}</span>
                  </td>
                  <td style={{ padding: 8, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                    {!isRevealed ? '{"..."}' : key.keyValue}
                  </td>
                  <td style={{ padding: 8, color: key.ttlSeconds === -1 ? 'var(--text-dim)' : 'var(--accent-amber)' }}>
                    {key.ttlSeconds === -1 ? 'Persistent' : `${key.ttlSeconds}s`}
                  </td>
                  <td style={{ padding: 8, color: 'var(--text-dim)' }}>
                    {key.memoryBytes} B
                  </td>
                  <td style={{ padding: 8, display: 'flex', gap: 6, justifyContent: 'center' }}>
                    <button
                      className="btn-secondary"
                      onClick={() => toggleReveal(key.id)}
                      style={{ padding: 4 }}
                      title={isRevealed ? 'Collapse payload' : 'Expand payload'}
                    >
                      {isRevealed ? <EyeOff size={10} /> : <Eye size={10} />}
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => onDelete(key.id)}
                      style={{ padding: 4, borderColor: 'var(--accent-rose)' }}
                    >
                      <Trash2 size={10} color="var(--accent-rose)" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Key Form */}
      <form onSubmit={handleSubmit} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 16, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="key:name"
          value={newKeyName}
          onChange={(e) => setNewKeyName(e.target.value)}
          required
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 4, padding: '6px 10px', color: '#fff', fontSize: 11, fontFamily: 'var(--font-mono)', outline: 'none' }}
        />
        <input
          type="text"
          placeholder="value payload"
          value={newKeyValue}
          onChange={(e) => setNewKeyValue(e.target.value)}
          required
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 4, padding: '6px 10px', color: '#fff', fontSize: 11, fontFamily: 'var(--font-mono)', outline: 'none' }}
        />
        <select
          value={newKeyType}
          onChange={(e) => setNewKeyType(e.target.value)}
          style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 4, padding: 6, color: '#fff', fontSize: 11 }}
        >
          <option value="string">string</option>
          <option value="hash">hash</option>
          <option value="list">list</option>
        </select>
        
        <input
          type="number"
          placeholder="TTL (seconds)"
          value={newTtl}
          onChange={(e) => setNewTtl(Number(e.target.value))}
          style={{ width: 100, background: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 4, padding: '6px 10px', color: '#fff', fontSize: 11, outline: 'none' }}
        />

        <button type="submit" className="btn-primary" style={{ padding: '6px 12px', fontSize: 11, marginLeft: 'auto' }}>
          <Plus size={12} /> SET Key
        </button>
      </form>

    </div>
  );
};
