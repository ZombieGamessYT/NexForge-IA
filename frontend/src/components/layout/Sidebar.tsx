"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MessageSquare, Trash2, Settings, Bot, Zap, ChevronLeft } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { cn, truncate, formatDate } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const { sessions, activeSessionId, sidebarOpen, createSession, setActiveSession, deleteSession, toggleSidebar } = useChatStore();
  const pathname = usePathname();

  const navItems = [
    { href: "/chat", icon: MessageSquare, label: "Chat" },
    { href: "/agents", icon: Bot, label: "Agents" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          exit={{ x: -280 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-72 h-full nexora-glass border-r border-white/5 flex flex-col shrink-0"
        >
          {/* Header */}
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                <Zap className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="font-semibold nexora-text text-sm">NexForge IA</span>
            </div>
            <button onClick={toggleSidebar} className="p-1 rounded-md hover:bg-white/5 text-white/30 hover:text-white/60 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Nav */}
          <div className="p-2 border-b border-white/5">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all",
                  pathname === item.href
                    ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/20"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                )}>
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </div>
              </Link>
            ))}
          </div>

          {/* New Chat */}
          <div className="p-3">
            <button
              onClick={() => createSession()}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/20 text-indigo-300 text-sm font-medium transition-all"
            >
              <Plus className="w-4 h-4" />
              New Chat
            </button>
          </div>

          {/* Sessions */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-0.5">
            <p className="px-3 py-1 text-xs text-white/20 font-medium uppercase tracking-wider">Recent</p>
            {sessions.length === 0 && (
              <p className="px-3 py-4 text-xs text-white/30 text-center">No chats yet</p>
            )}
            {sessions.map((session) => (
              <div
                key={session.id}
                onClick={() => setActiveSession(session.id)}
                className={cn(
                  "group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all",
                  activeSessionId === session.id
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:text-white/70 hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">{truncate(session.title, 28)}</p>
                    <p className="text-[10px] text-white/25">{formatDate(new Date(session.updatedAt))}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteSession(session.id); }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-white/5">
            <p className="text-[10px] text-white/20 text-center">Nexora Labs LLC · v1.0.0</p>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
