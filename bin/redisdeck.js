#!/usr/bin/env node

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// Handle --help commands
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
🗃️ RedisDeck — Visual Redis Key-Value Workspace CLI launcher
Usage:
  npx redisdeck      Start backend sync DB server (3085) and frontend dashboard (3084)
  npx redisdeck -h   Show help usage info
  `);
  process.exit(0);
}

console.log('🚀 Spawning RedisDeck profiling panels...');
console.log('Backend listening: http://localhost:3085');
console.log('Frontend dashboard: http://localhost:3084');

// Spawn backend
const backend = spawn('node', [path.resolve(projectRoot, 'server/index.js')], {
  stdio: 'inherit',
  cwd: projectRoot
});

// Spawn frontend dev server
const frontend = spawn('npx', ['vite'], {
  stdio: 'inherit',
  cwd: projectRoot
});

process.on('SIGINT', () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
});
