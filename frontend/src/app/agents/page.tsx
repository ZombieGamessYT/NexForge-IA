"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Play, Loader } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { api } from "@/lib/api";
import { useChatStore } from "@/store/chatStore";
import { cn } from "@/lib/utils";

interface Template { id: string; name: string; description: string; }

export default function AgentsPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [task, setTask] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [steps, setSteps] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const { selectedModel } = useChatStore();

  useEffect(() => {
    api.getAgentTemplates().then((d) => setTemplates(d.templates || []));
  }, []);

  const runAgent = async () => {
    if (!task.trim()) return;
    setRunning(true);
    setResult(null);
    setSteps([]);
    try {
      const data = await api.runAgent({ task, model: selectedModel, tools: [] });
      setResult(data.result);
      setSteps(data.steps || []);
    } catch {
      setResult("⚠️ Agent failed. Make sure the backend is running.");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI Agents</h1>
              <p className="text-xs text-white/30">Autonomous task execution powered by NexMind</p>
            </div>
          </div>

          {/* Templates */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => { setSelectedTemplate(t.id); setTask(t.description); }}
                className={cn(
                  "p-4 text-left rounded-xl border transition-all text-sm",
                  selectedTemplate === t.id
                    ? "border-purple-500/40 bg-purple-500/10 text-white"
                    : "border-white/5 nexora-glass text-white/50 hover:text-white/80 hover:border-white/10"
                )}
              >
                <p className="font-medium mb-1">{t.name}</p>
                <p className="text-xs opacity-60">{t.description}</p>
              </button>
            ))}
          </div>

          {/* Task input */}
          <div className="nexora-glass border border-white/10 rounded-2xl p-4 mb-4">
            <textarea
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Describe the task for the agent..."
              rows={4}
              className="w-full bg-transparent text-sm text-white placeholder-white/25 outline-none resize-none"
            />
            <div className="flex justify-end mt-3">
              <button
                onClick={runAgent}
                disabled={running || !task.trim()}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  task.trim() && !running
                    ? "bg-purple-500 hover:bg-purple-600 text-white"
                    : "bg-white/5 text-white/20 cursor-not-allowed"
                )}
              >
                {running ? <Loader className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                {running ? "Running..." : "Run Agent"}
              </button>
            </div>
          </div>

          {/* Result */}
          {result && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="nexora-glass border border-white/5 rounded-2xl p-5">
              <p className="text-xs text-white/30 mb-3 uppercase tracking-wider">Agent Output</p>
              <pre className="text-sm text-white/80 whitespace-pre-wrap font-sans">{result}</pre>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
