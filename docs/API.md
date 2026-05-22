# API Reference — NexForge IA
**Nexora Labs LLC · v1.0.0**

Base URL: `http://localhost:8000`
Interactive docs: `http://localhost:8000/docs`

---

## Authentication
No authentication required for local deployment.
Commercial deployments should add API key middleware.

---

## Endpoints

### Health
```
GET /health
→ { "status": "ok" }
```

### Chat

**POST /api/chat/**
```json
{
  "model": "deepseek-r1",
  "messages": [
    { "role": "user", "content": "Hello" }
  ],
  "session_id": "optional-uuid",
  "stream": true,
  "use_memory": true,
  "use_rag": false,
  "temperature": 0.7
}
```
Returns SSE stream when `stream: true`.

**GET /api/chat/history/{session_id}**
Returns conversation history for a session.

**DELETE /api/chat/history/{session_id}**
Clears session history.

---

### Models

**GET /api/models/**
Returns installed and recommended models.

**POST /api/models/pull/{model_name}**
Pulls a model from Ollama (SSE stream).

---

### Agents

**POST /api/agents/run**
```json
{
  "task": "Review this code for bugs",
  "model": "deepseek-r1",
  "tools": []
}
```

**GET /api/agents/templates**
Returns available agent templates.

---

### Files

**POST /api/files/upload**
Multipart form upload. Accepts: `.pdf`, `.txt`, `.md`, `.docx`

**DELETE /api/files/{file_id}**
Removes file from RAG index.

---

### Memory

**POST /api/memory/add**
**GET /api/memory/{session_id}**
**DELETE /api/memory/{session_id}**
