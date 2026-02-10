#!/bin/bash

echo "🦀 Starting Escape the Sandbox local server..."
echo ""
echo "The game will be available at:"
echo "  → http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

cd "$(dirname "$0")"
python3 -m http.server 8000
