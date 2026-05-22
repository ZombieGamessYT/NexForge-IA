"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MessageBubble } from "./MessageBubble";
import { useChatStore } from "@/store/chatStore";
import { Zap } from "lucide-react";

const STARTER_PROMPTS = [
  "Explain how RAG systems work",
  "Write a FastAPI authentication middleware",
  "Compare DeepSeek R1 vs Llama 3",
  "Help me design a SaaS architecture",
];

interface Props {
  onStarterClick: (prompt: string) => void;
}

export function ChatWindow({ onStarterClick }: Props) {
  const session = useChatStore((s) => s.getActiveSession());
  const isLoading = useChatStore((s) => s.isLoading);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [session?.messages]);

  if (!session || session.messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center nexora-glow">
            <Zap className="w-8 h-8 text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold nexora-text mb-2">NexForge IA</h2>
          <p className="text-white/30 text-sm">Your offline AI assistant. What can I help you build?</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 max-w-lg w-full">
          {STARTER_PROMPTS.map((prompt, i) => (
            <motion.button
              key={prompt}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => onStarterClick(prompt)}
              className="p-3 text-left nexora-glass border border-white/5 hover:border-indigo-500/20 rounded-xl text-xs text-white/50 hover:text-white/80 transition-all"
            >
              {prompt}
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-4">
      {session.messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isLoading && (
        <div className="flex gap-3">
          <div className="w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-500/20 flex items-center justify-center text-sm">⚡</div>
          <div className="nexora-glass border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm">
            <div className="flex gap-1.5 items-center h-4">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
