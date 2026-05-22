#!/bin/bash
# ============================================
# NexForge IA — GitHub Push Script
# Nexora Labs LLC
# Usage: ./scripts/push-to-github.sh YOUR_TOKEN
# ============================================

set -e

GITHUB_TOKEN="${1:-}"
GITHUB_USER="ZombieGamessYT"
REPO_NAME="NexForge-IA"
REMOTE_URL="https://${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git"

if [ -z "$GITHUB_TOKEN" ]; then
  echo "❌ Usage: $0 <github_token>"
  echo "   Get your token: GitHub → Settings → Developer settings → Personal access tokens"
  exit 1
fi

echo "⚡ NexForge IA — Initializing Git..."

cd "$(dirname "$0")/.."

git init
git add -A
git commit -m "feat: Initial NexForge IA release

🚀 Full-stack offline AI platform by Nexora Labs LLC

- Next.js 15 frontend with Framer Motion & Shadcn UI
- FastAPI backend with streaming chat
- Ollama runtime (DeepSeek R1, Llama 3, Qwen2.5, Phi3, Gemma)
- ChromaDB memory & RAG system
- AI Agents with LangChain
- File upload & analysis
- Docker Compose setup
- Production-ready architecture"

git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE_URL"

echo "📤 Pushing to GitHub..."
git push -u origin main --force

echo ""
echo "✅ NexForge IA successfully pushed to GitHub!"
echo "🔗 https://github.com/${GITHUB_USER}/${REPO_NAME}"
