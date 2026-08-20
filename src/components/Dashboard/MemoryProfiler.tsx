import React from 'react';
import { RedisKey } from '../../types/redis';
import { Database, HardDrive, ShieldCheck, Activity } from 'lucide-react';

interface Props {
  keys: RedisKey[];
}

export const MemoryProfiler: React.FC<Props> = ({ keys }) => {
  let totalMemory = 0;
  
  keys.forEach((key) => {
    totalMemory += key.memoryBytes;
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
      
      <div className="stat-card" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 14 }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <HardDrive size={10} color="var(--accent-blue)" /> Memory Consumption
        </div>
        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-main)', display: 'block', marginTop: 4 }}>
          {totalMemory} Bytes
        </span>
        <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>Used Redis memory footprint</span>
      </div>

      <div className="stat-card" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 14 }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Database size={10} color="var(--accent-emerald)" /> Total Keys
        </div>
        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-emerald)', display: 'block', marginTop: 4 }}>
          {keys.length} Keys
        </span>
        <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>Namespace registry index size</span>
      </div>

      <div className="stat-card" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: 14 }}>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Activity size={10} color="var(--accent-amber)" /> DB Health Status
        </div>
        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-amber)', display: 'block', marginTop: 4 }}>
          99.9% OK
        </span>
        <span style={{ fontSize: 9, color: 'var(--text-dim)' }}>Simulated cache status check</span>
      </div>

    </div>
  );
};
