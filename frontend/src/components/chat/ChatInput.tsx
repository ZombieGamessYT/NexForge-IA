"use client";
import { useState, useRef, KeyboardEvent } from "react";
import { Send, Paperclip, Mic, StopCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  onSend: (message: string) => void;
  onFileUpload?: (file: File) => void;
  isLoading: boolean;
  onStop?: () => void;
}

export function ChatInput({ onSend, onFileUpload, isLoading, onStop }: Props) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!value.trim() || isLoading) return;
    onSend(value.trim());
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
  };

  return (
    <div className="p-4">
      <div className={cn(
        "nexora-glass border rounded-2xl transition-all duration-200",
        value ? "border-indigo-500/30 nexora-glow" : "border-white/10"
      )}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder="Message NexForge IA..."
          rows={1}
          className="w-full bg-transparent px-4 pt-4 pb-2 text-sm text-white placeholder-white/25 resize-none outline-none scrollbar-thin"
          style={{ maxHeight: "200px" }}
        />
        <div className="flex items-center justify-between px-3 pb-3">
          <div className="flex items-center gap-1">
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              accept=".pdf,.txt,.md,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file && onFileUpload) onFileUpload(file);
                e.target.value = "";
              }}
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-all"
              title="Attach file"
            >
              <Paperclip className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <p className="text-[10px] text-white/20">⏎ send · ⇧⏎ newline</p>
            {isLoading ? (
              <button
                onClick={onStop}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/20 text-red-400 text-xs hover:bg-red-500/30 transition-all"
              >
                <StopCircle className="w-3.5 h-3.5" />
                Stop
              </button>
            ) : (
              <motion.button
                onClick={handleSend}
                disabled={!value.trim()}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  value.trim()
                    ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                    : "bg-white/5 text-white/20 cursor-not-allowed"
                )}
              >
                <Send className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
