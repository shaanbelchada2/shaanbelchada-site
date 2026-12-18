#!/usr/bin/env bash
# ==============================================================================
# Shaan Belchada Website - Deploy Local Changes ONLY to Development (Port 3001)
# Never touches Production (/var/www/shaanbelchada / www.shaanbelchada.com)
# ==============================================================================
set -e

LOCAL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SERVER="ubuntu@13.233.72.171"
DEV_DIR="/var/www/shaanbelchada-development"

echo "🛠️ Syncing local workspace ONLY to Development (${DEV_DIR})..."
rsync -az --delete \
    --exclude '.git' \
    --exclude 'node_modules' \
    --exclude '.next' \
    --exclude '.env.local' \
    --exclude '.local-cms.json' \
    --exclude '.local-seo-status.json' \
    --exclude 'public/uploads' \
    "$LOCAL_DIR/" "${SERVER}:${DEV_DIR}/"

echo "🏗️ Building & restarting shaanbelchada-development (https://dev.shaanbelchada.com)..."
ssh -o BatchMode=yes "$SERVER" "cd ${DEV_DIR} && ([ -d node_modules ] || npm ci) && APP_ENV=development NODE_OPTIONS='--max-old-space-size=1536' npm run build && sudo systemctl restart shaanbelchada-development"

echo "✅ Development deployed: https://dev.shaanbelchada.com (Production untouched)"
