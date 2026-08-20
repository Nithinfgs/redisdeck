import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3085;

// Fetch all keys
app.get('/api/keys', (req, res) => {
  try {
    const query = db.prepare("SELECT * FROM redis_keys ORDER BY keyName ASC");
    const rows = query.all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch command logs
app.get('/api/logs', (req, res) => {
  try {
    const query = db.prepare("SELECT * FROM command_logs ORDER BY id DESC LIMIT 50");
    const rows = query.all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add mock key
app.post('/api/key/add', (req, res) => {
  try {
    const { keyName, keyType, keyValue, ttlSeconds } = req.body;
    if (!keyName || !keyType || !keyValue) {
      return res.status(400).json({ error: 'Missing key parameters.' });
    }

    const countQuery = db.prepare("SELECT COUNT(*) as count FROM redis_keys");
    const nextIdx = (countQuery.get().count) + 1;
    const keyId = 'key_' + nextIdx;
    
    const now = new Date().toLocaleTimeString();
    const memoryBytes = Math.round(64 + Math.random() * 512);

    const insertQuery = db.prepare(`
      INSERT INTO redis_keys (id, timestamp, keyName, keyType, keyValue, ttlSeconds, memoryBytes)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    insertQuery.run(keyId, now, keyName, keyType, keyValue, Number(ttlSeconds || -1), memoryBytes);

    res.json({ id: keyId, timestamp: now, keyName, keyType, keyValue, ttlSeconds, memoryBytes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete key
app.post('/api/key/delete', (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Missing key ID.' });
    }

    const deleteQuery = db.prepare("DELETE FROM redis_keys WHERE id = ?");
    deleteQuery.run(id);

    res.json({ id, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Run simulated console commands
app.post('/api/command/run', (req, res) => {
  try {
    const { commandStr } = req.body;
    if (!commandStr) {
      return res.status(400).json({ error: 'Missing command statement.' });
    }

    const parts = commandStr.trim().split(/\s+/);
    const cmd = parts[0].toUpperCase();
    const now = new Date().toLocaleTimeString();

    const countQuery = db.prepare("SELECT COUNT(*) as count FROM command_logs");
    const nextIdx = (countQuery.get().count) + 1;
    const logId = 'log_' + nextIdx;

    let status = 'OK';
    let output = '';

    if (cmd === 'SET') {
      const key = parts[1];
      const val = parts.slice(2).join(' ');
      if (!key || !val) {
        status = 'ERR: syntax error';
      } else {
        const insertQuery = db.prepare(`
          INSERT INTO redis_keys (id, timestamp, keyName, keyType, keyValue, ttlSeconds, memoryBytes)
          VALUES (?, ?, ?, 'string', ?, -1, 128)
        `);
        insertQuery.run('key_cli_' + Math.round(Math.random() * 1000), now, key, val);
        output = 'OK';
      }
    } else if (cmd === 'GET') {
      const key = parts[1];
      if (!key) {
        status = 'ERR: syntax error';
      } else {
        const getQuery = db.prepare("SELECT keyValue FROM redis_keys WHERE keyName = ?");
        const row = getQuery.get(key);
        output = row ? row.keyValue : '(nil)';
      }
    } else {
      output = `Simulated output for Command: ${cmd}`;
    }

    const insertLog = db.prepare(`
      INSERT INTO command_logs (id, timestamp, commandStr, status)
      VALUES (?, ?, ?, ?)
    `);
    insertLog.run(logId, now, commandStr, status);

    res.json({ id: logId, timestamp: now, commandStr, status, output });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reset database logs
app.post('/api/reset', (req, res) => {
  try {
    db.exec("DELETE FROM redis_keys");
    db.exec("DELETE FROM command_logs");
    
    // Seed standard base asset
    const now = new Date().toLocaleTimeString();
    const insertKey = db.prepare(`
      INSERT INTO redis_keys (id, timestamp, keyName, keyType, keyValue, ttlSeconds, memoryBytes)
      VALUES ('key_1', ?, 'app:status', 'string', 'healthy', -1, 32)
    `);
    insertKey.run(now);

    res.json({ message: 'Database reset successful.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});
