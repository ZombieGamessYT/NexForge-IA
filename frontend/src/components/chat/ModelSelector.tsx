"use client";
import { ChevronDown } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { useState } from "react";
import { cn } from "@/lib/utils";

const MODEL_ICONS: Record<string, string> = {
  "deepseek-r1": "🧠",
  "llama3": "🦙",
  "qwen2.5": "⚡",
  "phi3": "🔥",
  "gemma": "💎",
};

export function ModelSelector() {
  const { models, selectedModel, setSelectedModel } = useChatStore();
  const [open, setOpen] = useState(false);

  const allModels = models.length > 0
    ? models
    : [
        { name: "deepseek-r1", description: "Reasoning & coding" },
        { name: "llama3", description: "General purpose" },
        { name: "qwen2.5", description: "Multilingual" },
        { name: "phi3", description: "Fast & lightweight" },
        { name: "gemma", description: "Google open model" },
      ];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg nexora-glass border border-white/10 hover:border-indigo-500/30 text-sm text-white/70 hover:text-white transition-all"
      >
        <span>{MODEL_ICONS[selectedModel] || "🤖"}</span>
        <span className="font-medium">{selectedModel}</span>
        <ChevronDown className={cn("w-3 h-3 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute top-full mt-2 left-0 w-56 nexora-glass border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
          {allModels.map((model) => (
            <button
              key={model.name}
              onClick={() => { setSelectedModel(model.name); setOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm transition-all",
                selectedModel === model.name
                  ? "bg-indigo-500/20 text-indigo-300"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <span className="text-base">{MODEL_ICONS[model.name] || "🤖"}</span>
              <div>
                <p className="font-medium text-xs">{model.name}</p>
                {"description" in model && <p className="text-[10px] text-white/30">{(model as any).description}</p>}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
