# Installation Guide — NexForge IA
**Nexora Labs LLC · v1.0.0**

---

## Prerequisites

| Requirement | Minimum Version | Download |
|-------------|----------------|---------|
| Node.js | 20.x LTS | [nodejs.org](https://nodejs.org) |
| Python | 3.11+ | [python.org](https://python.org) |
| Ollama | Latest | [ollama.ai](https://ollama.ai) |
| Git | 2.x | [git-scm.com](https://git-scm.com) |

**RAM:** 8GB minimum, 16GB recommended
**Disk:** 10GB+ free (for AI models)

---

## Step 1 — Install Ollama

```bash
# Linux / macOS
curl -fsSL https://ollama.ai/install.sh | sh

# Windows — download from
# https://ollama.ai/download
```

Pull the models you want:

```bash
ollama pull deepseek-r1   # Recommended — best reasoning
ollama pull llama3        # General purpose
ollama pull qwen2.5       # Multilingual
ollama pull phi3          # Lightweight & fast
ollama pull gemma         # Google open model
```

Verify Ollama is running:
```bash
ollama list
```

---

## Step 2 — Clone the Repository

```bash
git clone https://github.com/ZombieGamessYT/NexForge-IA.git
cd NexForge-IA
```

---

## Step 3 — Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Linux/macOS)
source venv/bin/activate

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env

# Start backend
uvicorn main:app --reload --port 8000
```

Backend will be available at: http://localhost:8000
API docs at: http://localhost:8000/docs

---

## Step 4 — Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local

# Start development server
npm run dev
```

Frontend will be available at: http://localhost:3000

---

## Step 5 — Verify Installation

1. Open http://localhost:3000
2. Go to Settings — verify backend shows "online"
3. Select a model and start a chat
4. Test file upload with a PDF

---

## Docker Setup (Alternative)

```bash
# From project root
docker compose up -d
```

Services:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000

---

## Troubleshooting

**Backend not connecting:**
- Ensure Ollama is running: `ollama serve`
- Check CORS settings in `.env`

**Model not found:**
- Run `ollama pull <model-name>`
- Verify with `ollama list`

**Port already in use:**
- Change port in `.env` and frontend `.env.local`

---

## Support

GitHub Issues: https://github.com/ZombieGamessYT/NexForge-IA/issues
Email: support@nexoralabs.dev
