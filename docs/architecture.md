# NexForge IA — Architecture

## Overview

```
┌─────────────────────────────────────────────────┐
│                  NexForge IA                    │
│                 Nexora Labs LLC                  │
└─────────────────────────────────────────────────┘
         │
         ├── Frontend (Next.js 15)
         │    ├── Chat Interface (SSE streaming)
         │    ├── Agent Runner
         │    ├── Settings
         │    └── Zustand State
         │
         └── Backend (FastAPI)
              ├── /api/chat     → Ollama streaming
              ├── /api/models   → Model management
              ├── /api/agents   → LangChain agents
              ├── /api/memory   → ChromaDB sessions
              └── /api/files    → RAG indexing
```

## Data Flow

### Chat with Memory

```
User → Frontend → POST /api/chat
                       ↓
              Retrieve memory (ChromaDB)
                       ↓
              Inject context into prompt
                       ↓
              Ollama (local model)
                       ↓
              SSE stream → Frontend
                       ↓
              Save to memory (ChromaDB)
```

### RAG Flow

```
User uploads file → /api/files/upload
                          ↓
                   Extract text (pypdf/docx)
                          ↓
                   Chunk & embed → ChromaDB
                          ↓
                   User queries with use_rag=true
                          ↓
                   Semantic search → top-k chunks
                          ↓
                   Inject into prompt context
```

## Security

- All AI runs locally (no external API calls)
- Files stored in isolated uploads directory
- CORS configured for frontend only
- No telemetry or data collection

## Scaling Path (SaaS)

1. Add Auth (Supabase / Auth.js)
2. Add per-user ChromaDB collections
3. Add billing (Stripe)
4. Add team workspaces
5. Containerize with Docker
6. Deploy to Railway / Fly.io
