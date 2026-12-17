#!/bin/bash

# Navigate to the script's directory (project root)
cd "$(dirname "$0")"

# Add common paths to PATH just in case
export PATH=$PATH:/usr/local/bin

# Try to load NVM (Node Version Manager) if present
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  . "$NVM_DIR/nvm.sh"
elif [ -s "/usr/local/opt/nvm/nvm.sh" ]; then
  . "/usr/local/opt/nvm/nvm.sh"
fi

# Fallback: Source shell profiles if npm is still missing
if ! command -v npm &> /dev/null; then
    if [ -f "$HOME/.zshrc" ]; then source "$HOME/.zshrc"; fi
    if [ -f "$HOME/.bash_profile" ]; then source "$HOME/.bash_profile"; fi
fi

if ! command -v npm &> /dev/null; then
    echo "Still cannot find npm. You may need to run this from your terminal manually."
    read -p "Press any key to exit..."
    exit 1
fi

echo "-----------------------------------------------"
echo "Step 1: Cleaning up existing processes..."
# Kill processes on port 3000 (React/Next.js) and 5001 (Express)
lsof -ti :3000,5001 | xargs kill -9 2>/dev/null || true

# Also kill any stray next-dev processes
ps aux | grep 'next-dev' | grep -v grep | awk '{print $2}' | xargs kill -9 2>/dev/null || true

echo "Step 2: Clearing build artifacts and locks..."
# Clear Next.js cache and lock file to prevent "Unable to acquire lock" errors
rm -rf client/.next
rm -f client/.next/dev/lock

echo "Step 3: Starting TrustCheck..."
echo "Client will open at http://localhost:3000"
echo "Server API running on port 5001"

# Open the default browser to localhost:3000 after 8 seconds (giving it more time to start)
(sleep 8 && open -a "Google Chrome" "http://localhost:3000" || open "http://localhost:3000") &

echo "-----------------------------------------------"
# Start the development server (Client + Server concurrently)
npm run dev

echo "Server stopped. Press any key to close..."
read -n 1 -s -r
