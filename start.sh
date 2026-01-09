#!/bin/bash
echo "🚀 启动 Twinkle流量捕手..."
echo ""
echo "📋 检查环境..."

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装"
    exit 1
fi
echo "✅ Node.js $(node -v)"

# 检查npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装"
    exit 1
fi
echo "✅ npm $(npm -v)"

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 检查API密钥
if grep -q "your_api_key_here" .env.local 2>/dev/null; then
    echo ""
    echo "⚠️  警告: 请先在 .env.local 文件中配置您的 GEMINI_API_KEY"
    echo "   编辑命令: nano .env.local"
    echo ""
fi

echo ""
echo "🎉 启动开发服务器..."
npm run dev
