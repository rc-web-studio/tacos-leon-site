#!/bin/bash
# Double-click this file to run the Tacos León site on your Mac.
cd "$(dirname "$0")"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js isn't installed yet. Install it from https://nodejs.org, then double-click this file again."
  read -n 1 -s -r -p "Press any key to close."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "First run: installing packages (about a minute)..."
  npm install || { read -n 1 -s -r -p "npm install failed. Press any key to close."; exit 1; }
fi

echo "Starting the site. It will open in your browser. Close this window (or press Ctrl+C) to stop it."
(sleep 3; open "http://localhost:5173") &
npm run dev
