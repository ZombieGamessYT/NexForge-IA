"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Cpu, Database, Wifi, Download } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { useChatStore } from "@/store/chatStore";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { selectedModel, setSelectedModel } = useChatStore();
  const [backendStatus, setBackendStatus] = useState<"checking" | "online" | "offline">("checking");
  const [ollamaModels, setOllamaModels] = useState<any[]>([]);
  const [recommended, setRecommended] = useState<any[]>([]);

  useEffect(() => {
    api.health().then(() => setBackendStatus("online")).catch(() => setBackendStatus("offline"));
    api.getModels().then((d) => {
      setOllamaModels(d.models || []);
      setRecommended(d.recommended || []);
    }).catch(() => {});
  }, []);

  const statusColor = { checking: "yellow", online: "green", offline: "red" }[backendStatus];

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center">
              <Settings className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Settings</h1>
              <p className="text-xs text-white/30">NexForge IA · Nexora Labs</p>
            </div>
          </div>

          {/* System Status */}
          <div className="nexora-glass border border-white/5 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Wifi className="w-4 h-4 text-white/40" />
              <p className="text-sm font-medium text-white/70">System Status</p>
            </div>
            <div className="flex items-center gap-3">
              <div className={cn("w-2 h-2 rounded-full", {
                "bg-yellow-400 animate-pulse": backendStatus === "checking",
                "bg-green-400": backendStatus === "online",
                "bg-red-400": backendStatus === "offline",
              })} />
              <p className="text-sm text-white/60">
                Backend: <span className="font-medium text-white">{backendStatus}</span>
              </p>
            </div>
          </div>

          {/* Active Model */}
          <div className="nexora-glass border border-white/5 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="w-4 h-4 text-white/40" />
              <p className="text-sm font-medium text-white/70">Active Model</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {recommended.map((m) => (
                <button
                  key={m.name}
                  onClick={() => setSelectedModel(m.name)}
                  className={cn(
                    "p-3 text-left rounded-xl border text-xs transition-all",
                    selectedModel === m.name
                      ? "border-indigo-500/40 bg-indigo-500/10"
                      : "border-white/5 hover:border-white/10 hover:bg-white/5"
                  )}
                >
                  <p className="font-medium text-white">{m.name}</p>
                  <p className="text-white/30 mt-0.5">{m.description}</p>
                  <p className="text-indigo-400 mt-1">{m.size}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Installed Models */}
          <div className="nexora-glass border border-white/5 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-4 h-4 text-white/40" />
              <p className="text-sm font-medium text-white/70">Installed Models ({ollamaModels.length})</p>
            </div>
            {ollamaModels.length === 0 ? (
              <p className="text-xs text-white/30">No models found. Install Ollama and pull models to get started.</p>
            ) : (
              <div className="space-y-2">
                {ollamaModels.map((m) => (
                  <div key={m.name} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <p className="text-sm text-white/70">{m.name}</p>
                    <p className="text-xs text-white/30">{m.size || "—"}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <p className="text-center text-xs text-white/20">NexForge IA v1.0.0 · Nexora Labs LLC © 2026</p>
        </motion.div>
      </div>
    </div>
  );
}
