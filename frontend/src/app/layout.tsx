import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NexForge IA — Nexora Labs",
  description: "Advanced Offline AI Agent Platform by Nexora Labs LLC",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="h-screen overflow-hidden">{children}</body>
    </html>
  );
}
