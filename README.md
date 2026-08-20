<div align="center">

# 🗃️ RedisDeck
### Visual Redis Key-Value Workspace, Console Terminal & Memory Profiler
*Visual Redis monitoring made minimal. RedisDeck connects to your local Redis instance, visualizes key-value databases, filters keys by namespace, and charts memory usage in real-time.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB.svg)](https://reactjs.org/)
[![Database](https://img.shields.io/badge/KeyScope-node:sqlite-10B981.svg)](https://github.com/Nithinfgs/redisdeck)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**A local visual Redis key explorer panel. Inspect TTL durations, evaluate memory footprint bytes, and run terminal CLI statement query runners.**

[Quickstart](#-quickstart) · [Key Features](#-key-features) · [Architecture](#-architecture)

---

</div>

## 🌟 Key Features

- **🔎 Key-Value Explorer Grid**: Visual catalog details keys name, TTL duration, type, and value configurations.
- **🛡️ CLI terminal Console**: Dark console queries simulator running SET/GET operations.
- **⏱️ Memory Profiler metrics**: Monitors database total key capacity and active connection speeds.
- **🗃️ Built-in SQLite logs**: Powered by Node's built-in `node:sqlite` database interface.

---

## 🏗️ Architecture

```mermaid
graph TD
    A["🕹️ React App Dashboard"] --> B["⚙️ REST API client Gateway"]
    B -- GET /api/keys -- C["🗄️ Express Server (Port 3085)"]
    B -- POST /api/command/run -- C
    C --> D["🗃️ Built-in Node:SQLite database"]
```

---

## 🚀 Quickstart

### Run locally using the CLI command:

```bash
# Clone repository
git clone https://github.com/Nithinfgs/redisdeck.git
cd redisdeck

# Install dependencies
npm install

# Start visual workspace
node bin/redisdeck.js
```

Open dashboard on **`http://localhost:3084`** and backend sync server on **`http://localhost:3085`**.

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

<div align="center">
  <sub>Maintained by <a href="https://github.com/Nithinfgs">@Nithinfgs</a> and the database caching operations dev community.</sub>
</div>
