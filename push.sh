#!/bin/bash
echo ""
echo "⚡ NexForge IA — GitHub Push"
echo "=============================="
echo ""
echo "Pega tu GitHub Token y presiona ENTER:"
read -r TOKEN

if [ -z "$TOKEN" ]; then
  echo "❌ Token vacío. Intenta de nuevo."
  exit 1
fi

cd "$(dirname "$0")"

git remote remove origin 2>/dev/null
git remote add origin "https://${TOKEN}@github.com/ZombieGamessYT/NexForge-IA.git"
git branch -M main
git push -u origin main --force

echo ""
echo "✅ Subido a GitHub!"
echo "🔗 https://github.com/ZombieGamessYT/NexForge-IA"
