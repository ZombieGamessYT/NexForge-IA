<div align="center">

  <img src="https://img.shields.io/badge/⚡_NexForge_IA-Nexora_Labs-6366f1?style=for-the-badge" />

  <h1>NexForge IA</h1>
  <p><strong>Advanced Offline AI Agent Platform</strong></p>
  <p>Built with precision by <strong>Nexora Labs LLC</strong></p>

  <br/>

  ![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=nextdotjs)
  ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi)
  ![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)
  ![Ollama](https://img.shields.io/badge/Ollama-Local_AI-black?style=flat-square)
  ![ChromaDB](https://img.shields.io/badge/ChromaDB-Memory-orange?style=flat-square)
  ![License](https://img.shields.io/badge/License-Nexora_Proprietary-red?style=flat-square)
  ![Version](https://img.shields.io/badge/Version-1.0.0-brightgreen?style=flat-square)

</div>

---

## What is NexForge IA?

NexForge IA is a **production-ready, fully offline AI assistant platform** that runs entirely on your own hardware.

No API keys. No cloud. No subscriptions. Full control over your data and AI.

Inspired by the best of Claude, ChatGPT, Cursor, and Open Interpreter — engineered for power users, developers, and teams who demand **privacy, speed, and autonomy**.

---

## Features

| Feature | Description |
|---------|-------------|
| 🔒 **100% Offline** | All AI runs locally. Zero external API calls |
| 🧠 **Persistent Memory** | Remembers conversations via ChromaDB |
| 📄 **RAG System** | Upload docs and chat with them |
| 🤖 **AI Agents** | Autonomous multi-step task execution |
| 💬 **Streaming Chat** | Real-time SSE token streaming |
| 📁 **File Analysis** | PDF, DOCX, TXT, Markdown support |
| 🧩 **Multi-Model** | Switch between DeepSeek, Llama, Qwen, Phi, Gemma |
| 🎨 **Premium UI** | Next.js 15 + Framer Motion + Tailwind |
| 🐳 **Docker Ready** | One-command deployment |
| 🚀 **SaaS Architecture** | Designed to scale |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript, TailwindCSS, Framer Motion |
| State | Zustand |
| Backend | Python 3.11, FastAPI, Uvicorn |
| AI Framework | LangChain |
| AI Runtime | Ollama |
| Memory & RAG | ChromaDB |
| File Parsing | pypdf, python-docx |
| Containerization | Docker, Docker Compose |

---

## Quick Start

### Requirements
- [Node.js 20+](https://nodejs.org)
- [Python 3.11+](https://python.org)
- [Ollama](https://ollama.ai)
- 8GB RAM minimum

### 1. Install Ollama & pull a model
```bash
curl -fsSL https://ollama.ai/install.sh | sh
ollama pull deepseek-r1
```

### 2. Clone & run backend
```bash
git clone https://github.com/ZombieGamessYT/NexForge-IA.git
cd NexForge-IA/backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

### 3. Run frontend
```bash
cd ../frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open **http://localhost:3000** 🚀

### Docker (alternative)
```bash
docker compose up -d
```

---

## Project Structure

```
nexforge-ia/
├── frontend/
│   └── src/
│       ├── app/              # Next.js pages (chat, agents, settings)
│       ├── components/       # UI components
│       ├── store/            # Zustand state
│       └── lib/              # API client & utilities
├── backend/
│   ├── main.py               # FastAPI entry point
│   └── app/
│       ├── routers/          # chat, models, agents, memory, files
│       ├── services/         # ollama, memory, rag
│       ├── models/           # Pydantic schemas
│       └── core/             # Config
├── docs/                     # Documentation
│   ├── architecture.md
│   ├── INSTALLATION.md
│   └── API.md
├── LICENSE
├── PRIVACY_POLICY.md
├── TERMS_OF_USE.md
├── RIGHT_OF_USE_LICENSE.md
├── WARRANTY.md
├── SECURITY.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── CHANGELOG.md
```

---

## Documentation

| Document | Description |
|----------|-------------|
| [Installation Guide](docs/INSTALLATION.md) | Full setup instructions |
| [API Reference](docs/API.md) | All endpoints documented |
| [Architecture](docs/architecture.md) | System design & data flow |
| [Changelog](CHANGELOG.md) | Version history |
| [Contributing](CONTRIBUTING.md) | How to contribute |
| [Security](SECURITY.md) | Security policy & reporting |

---

## Legal

| Document | Description |
|----------|-------------|
| [LICENSE](LICENSE) | Nexora Labs Proprietary License |
| [Right of Use License](RIGHT_OF_USE_LICENSE.md) | Personal / Team / Commercial tiers |
| [Terms of Use](TERMS_OF_USE.md) | Usage terms and conditions |
| [Privacy Policy](PRIVACY_POLICY.md) | Data handling & privacy |
| [Warranty](WARRANTY.md) | Warranty disclaimer |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community standards |

---

## Roadmap

- [ ] Electron desktop app
- [ ] Discord bot integration
- [ ] Voice input / output
- [ ] Plugin system
- [ ] SaaS billing layer (Stripe)
- [ ] Team workspaces
- [ ] Mobile app

---

## License

This project is licensed under the **Nexora Labs Proprietary License**.
See [LICENSE](LICENSE) for full terms.

Commercial use requires a separate agreement. Contact: **commercial@nexoralabs.dev**

---

<div align="center">
  <p>Built with ⚡ by <strong>Nexora Labs LLC</strong></p>
  <p>
    <a href="https://nexoralabs.dev">Website</a> ·
    <a href="mailto:dev@nexoralabs.dev">Contact</a> ·
    <a href="https://github.com/ZombieGamessYT/NexForge-IA/issues">Issues</a>
  </p>
  <p><sub>© 2026 Nexora Labs LLC. All rights reserved.</sub></p>
</div>
