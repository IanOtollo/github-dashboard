#!/bin/bash

echo "🚀 GitHub Dashboard - Automated Setup"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Install from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo "✅ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed!"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

# Ask if user wants to start dev server
read -p "🚀 Start development server now? (y/n): " start_server

if [ "$start_server" = "y" ] || [ "$start_server" = "Y" ]; then
    echo ""
    echo "🌐 Starting server at http://localhost:3000"
    echo "📝 Press Ctrl+C to stop"
    echo ""
    npm run dev
else
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "To start the server later, run:"
    echo "  npm run dev"
    echo ""
fi

echo ""
echo "📚 Next steps:"
echo "1. Open http://localhost:3000"
echo "2. Get GitHub token from: https://github.com/settings/tokens/new"
echo "3. Login with your username and token"
echo ""
echo "📖 Read QUICKSTART.md for detailed guide"
echo "🚀 Read DEPLOYMENT.md to deploy live"
echo ""
echo "Built by IOM Techs ❤️"
