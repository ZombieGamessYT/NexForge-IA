"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.push("/chat"), 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-20 h-20 mx-auto mb-6 rounded-2xl nexora-glass nexora-glow flex items-center justify-center"
        >
          <span className="text-4xl">⚡</span>
        </motion.div>
        <h1 className="text-4xl font-bold nexora-text mb-2">NexForge IA</h1>
        <p className="text-white/40 text-sm tracking-widest uppercase">Nexora Labs · Initializing</p>
        <motion.div
          className="mt-8 h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
