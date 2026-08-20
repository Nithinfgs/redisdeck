import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'redisdeck.db');

const db = new DatabaseSync(dbPath);

console.log('Connected to local SQLite database at server/redisdeck.db');

// Setup schema
db.exec(`
  CREATE TABLE IF NOT EXISTS redis_keys (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    keyName TEXT NOT NULL,
    keyType TEXT NOT NULL, -- string, hash, list, set, zset
    keyValue TEXT NOT NULL,
    ttlSeconds INTEGER NOT NULL, -- -1 for no expiration
    memoryBytes INTEGER NOT NULL
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS command_logs (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    commandStr TEXT NOT NULL,
    status TEXT NOT NULL
  )
`);

// Seed if empty
const countQuery = db.prepare("SELECT COUNT(*) as count FROM redis_keys");
const countResult = countQuery.get();

if (countResult && countResult.count === 0) {
  const insertKey = db.prepare(`
    INSERT INTO redis_keys (id, timestamp, keyName, keyType, keyValue, ttlSeconds, memoryBytes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const now = new Date().toLocaleTimeString();
  
  // Seed sample database table metadata profiles
  insertKey.run('key_1', now, 'user:1000:session', 'string', '{"id":1000,"name":"Nithin","role":"admin"}', 3600, 128);
  insertKey.run('key_2', now, 'global:feature_flags', 'hash', '{"payment_v2":"true","beta_ui":"false"}', -1, 256);
  insertKey.run('key_3', now, 'active_users_list', 'list', '["nithin","alex","sam"]', -1, 512);

  const insertLog = db.prepare(`
    INSERT INTO command_logs (id, timestamp, commandStr, status)
    VALUES (?, ?, ?, ?)
  `);

  insertLog.run('log_1', now, 'KEYS *', 'OK');
  insertLog.run('log_2', now, 'GET user:1000:session', 'OK');
  console.log('Seeded database with initial Redis keys.');
}

export default db;
