#!/usr/bin/env bash
# ==============================================================================
# Shaan Belchada Website - Promote Development -> Production
# Usage: bash /var/www/shaanbelchada-development/scripts/promote_to_production.sh [--with-cms]
# ==============================================================================
set -e

DEV_DIR="/var/www/shaanbelchada-development"
PROD_DIR="/var/www/shaanbelchada"
WITH_CMS=false

if [ "${1:-}" = "--with-cms" ]; then
    WITH_CMS=true
fi

echo "🚀 Promoting Shaan Belchada Development -> Production..."

# Sync application source & assets while protecting Prod .next, secrets & live CMS data
rsync -a --delete \
    --exclude '.git' \
    --exclude '.next' \
    --exclude '.env.local' \
    --exclude '.local-cms.json' \
    --exclude '.local-seo-status.json' \
    --exclude 'public/uploads' \
    "$DEV_DIR/" "$PROD_DIR/"

if [ "$WITH_CMS" = true ]; then
    echo "📝 Including Dev CMS content (.local-cms.json) and uploads..."
    [ -f "$DEV_DIR/.local-cms.json" ] && cp "$DEV_DIR/.local-cms.json" "$PROD_DIR/.local-cms.json"
    mkdir -p "$PROD_DIR/public/uploads"
    [ -d "$DEV_DIR/public/uploads" ] && rsync -a "$DEV_DIR/public/uploads/" "$PROD_DIR/public/uploads/"
fi

# Build directly inside PROD_DIR with APP_ENV=production so canonical & OG URLs target www.shaanbelchada.com
cd "$PROD_DIR"
APP_ENV=production NODE_OPTIONS="--max-old-space-size=1536" npm run build

sudo systemctl restart shaanbelchada

echo "=========================================================="
echo "✨ PROMOTION COMPLETE! Live at https://www.shaanbelchada.com ✨"
echo "=========================================================="
