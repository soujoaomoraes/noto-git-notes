#!/bin/bash

# Script simples para desenvolvimento do Noto
echo "🚀 Iniciando desenvolvimento do Noto..."

# Parar TODOS os processos Electron existentes (incluindo terminais)
echo "🛑 Parando processos Electron existentes..."
pkill -f "electron" 2>/dev/null || true
sleep 3

# Verificar se ainda há processos
if pgrep -f "electron" > /dev/null; then
    echo "⚠️  Forçando parada de processos restantes..."
    pkill -9 -f "electron" 2>/dev/null || true
    sleep 2
fi

# Build inicial
echo "📦 Fazendo build inicial..."
npm run build

# Iniciar Electron no mesmo terminal
echo "⚡ Iniciando Electron..."
echo "💡 Pressione Ctrl+C para parar o Electron"
echo ""

# Executar Electron no foreground (mesmo terminal)
NODE_ENV=development ./node_modules/.bin/electron . 