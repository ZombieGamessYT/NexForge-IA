import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Message, ChatSession, Model } from "@/types";
import { generateId } from "@/lib/utils";

interface ChatStore {
  sessions: ChatSession[];
  activeSessionId: string | null;
  models: Model[];
  selectedModel: string;
  isLoading: boolean;
  sidebarOpen: boolean;

  createSession: () => string;
  setActiveSession: (id: string) => void;
  deleteSession: (id: string) => void;
  addMessage: (sessionId: string, message: Omit<Message, "id" | "timestamp">) => void;
  updateLastMessage: (sessionId: string, content: string) => void;
  setModels: (models: Model[]) => void;
  setSelectedModel: (model: string) => void;
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  getActiveSession: () => ChatSession | null;
  clearSession: (id: string) => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      sessions: [],
      activeSessionId: null,
      models: [],
      selectedModel: "deepseek-r1",
      isLoading: false,
      sidebarOpen: true,

      createSession: () => {
        const id = generateId();
        const session: ChatSession = {
          id,
          title: "New Chat",
          messages: [],
          model: get().selectedModel,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((s) => ({
          sessions: [session, ...s.sessions],
          activeSessionId: id,
        }));
        return id;
      },

      setActiveSession: (id) => set({ activeSessionId: id }),

      deleteSession: (id) =>
        set((s) => ({
          sessions: s.sessions.filter((s) => s.id !== id),
          activeSessionId: s.activeSessionId === id ? null : s.activeSessionId,
        })),

      addMessage: (sessionId, message) => {
        const msg: Message = {
          ...message,
          id: generateId(),
          timestamp: new Date(),
        };
        set((s) => ({
          sessions: s.sessions.map((session) =>
            session.id === sessionId
              ? {
                  ...session,
                  messages: [...session.messages, msg],
                  title:
                    session.messages.length === 0 && message.role === "user"
                      ? message.content.slice(0, 40)
                      : session.title,
                  updatedAt: new Date(),
                }
              : session
          ),
        }));
      },

      updateLastMessage: (sessionId, content) => {
        set((s) => ({
          sessions: s.sessions.map((session) => {
            if (session.id !== sessionId) return session;
            const messages = [...session.messages];
            const last = messages[messages.length - 1];
            if (last && last.role === "assistant") {
              messages[messages.length - 1] = { ...last, content };
            }
            return { ...session, messages };
          }),
        }));
      },

      setModels: (models) => set({ models }),
      setSelectedModel: (model) => set({ selectedModel: model }),
      setLoading: (isLoading) => set({ isLoading }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      clearSession: (id) =>
        set((s) => ({
          sessions: s.sessions.map((session) =>
            session.id === id ? { ...session, messages: [] } : session
          ),
        })),

      getActiveSession: () => {
        const { sessions, activeSessionId } = get();
        return sessions.find((s) => s.id === activeSessionId) ?? null;
      },
    }),
    {
      name: "nexforge-chat-store",
      partialize: (s) => ({
        sessions: s.sessions.slice(0, 50),
        selectedModel: s.selectedModel,
        sidebarOpen: s.sidebarOpen,
      }),
    }
  )
);
