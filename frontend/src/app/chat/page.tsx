"use client";
import { useEffect, useRef } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { ChatInput } from "@/components/chat/ChatInput";
import { ModelSelector } from "@/components/chat/ModelSelector";
import { useChatStore } from "@/store/chatStore";
import { api } from "@/lib/api";
import { PanelLeft, Trash2 } from "lucide-react";

export default function ChatPage() {
  const {
    activeSessionId, createSession, setActiveSession,
    addMessage, updateLastMessage, setLoading,
    setModels, selectedModel, isLoading,
    toggleSidebar, sidebarOpen, clearSession,
  } = useChatStore();
  const session = useChatStore((s) => s.getActiveSession());
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!activeSessionId) {
      const id = createSession();
      setActiveSession(id);
    }
    api.getModels().then((data) => {
      if (data.models?.length > 0) setModels(data.models);
    }).catch(() => {});
  }, []);

  const handleSend = async (content: string) => {
    if (!content.trim() || isLoading) return;

    let sessionId = activeSessionId;
    if (!sessionId) {
      sessionId = createSession();
      setActiveSession(sessionId);
    }

    addMessage(sessionId, { role: "user", content });
    addMessage(sessionId, { role: "assistant", content: "", model: selectedModel });
    setLoading(true);

    const messages = [
      ...(session?.messages.map((m) => ({ role: m.role, content: m.content })) ?? []),
      { role: "user" as const, content },
    ];

    try {
      abortRef.current = new AbortController();
      const res = await api.chat({
        model: selectedModel,
        messages,
        session_id: sessionId,
        stream: true,
        use_memory: true,
      });

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const text = decoder.decode(value);
          const lines = text.split("\n").filter((l) => l.startsWith("data: "));
          for (const line of lines) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.content) {
                fullContent += data.content;
                updateLastMessage(sessionId!, fullContent);
              }
            } catch {}
          }
        }
      }
    } catch (err: any) {
      if (err.name !== "AbortError") {
        updateLastMessage(sessionId!, "⚠️ Error connecting to the backend. Make sure Ollama is running.");
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  };

  const handleFileUpload = async (file: File) => {
    try {
      const result = await api.uploadFile(file);
      const msg = result.indexed
        ? `📎 **${result.filename}** uploaded and indexed for RAG.`
        : `📎 **${result.filename}** uploaded (indexing failed).`;
      addMessage(activeSessionId!, { role: "assistant", content: msg });
    } catch {
      addMessage(activeSessionId!, { role: "assistant", content: "⚠️ File upload failed." });
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="h-14 border-b border-white/5 nexora-glass flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <button onClick={toggleSidebar} className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white/70 transition-all">
                <PanelLeft className="w-4 h-4" />
              </button>
            )}
            <ModelSelector />
          </div>
          <div className="flex items-center gap-2">
            {session && session.messages.length > 0 && (
              <button
                onClick={() => clearSession(activeSessionId!)}
                className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-all"
                title="Clear chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <ChatWindow onStarterClick={handleSend} />
        <ChatInput
          onSend={handleSend}
          onFileUpload={handleFileUpload}
          isLoading={isLoading}
          onStop={() => abortRef.current?.abort()}
        />
      </div>
    </div>
  );
}
