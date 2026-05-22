const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const api = {
  async getModels() {
    const res = await fetch(`${API_URL}/api/models/`);
    if (!res.ok) throw new Error("Failed to fetch models");
    return res.json();
  },

  async chat(payload: {
    model: string;
    messages: { role: string; content: string }[];
    session_id?: string;
    stream?: boolean;
    use_memory?: boolean;
    use_rag?: boolean;
    temperature?: number;
  }) {
    const res = await fetch(`${API_URL}/api/chat/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Chat request failed");
    return res;
  },

  async runAgent(payload: { task: string; model: string; tools: string[] }) {
    const res = await fetch(`${API_URL}/api/agents/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Agent task failed");
    return res.json();
  },

  async getAgentTemplates() {
    const res = await fetch(`${API_URL}/api/agents/templates`);
    return res.json();
  },

  async uploadFile(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${API_URL}/api/files/upload`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error("Upload failed");
    return res.json();
  },

  async clearHistory(sessionId: string) {
    await fetch(`${API_URL}/api/chat/history/${sessionId}`, { method: "DELETE" });
  },

  async health() {
    const res = await fetch(`${API_URL}/health`);
    return res.json();
  },
};
