#!/usr/bin/env bash
# ==============================================================================
# Shaan Belchada Official Website - AWS Lightsail Automated Setup Script
# Deploys Next.js 15 (Port 3000) behind Nginx with Let's Encrypt SSL support
# ==============================================================================
set -e

echo "🎸 Setting up Shaan Belchada Website on AWS Lightsail..."

# 1. Authorize Mac SSH Public Key for seamless direct terminal management
mkdir -p ~/.ssh
chmod 700 ~/.ssh
if ! grep -q "santosh1002git@github" ~/.ssh/authorized_keys 2>/dev/null; then
    echo "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIM5RapF5uQd3AekDUqDtWpgNRkhKtDiB2ovEsNiZdM2w santosh1002git@github" >> ~/.ssh/authorized_keys
    chmod 600 ~/.ssh/authorized_keys
fi

# 2. Clear any stale apt locks and disable interactive restart prompts
sudo killall -9 apt apt-get dpkg 2>/dev/null || true
sudo rm -f /var/lib/dpkg/lock* /var/cache/apt/archives/lock 2>/dev/null || true
sudo dpkg --configure -a 2>/dev/null || true
sudo sed -i "s/#\$nrconf{restart} = 'i';/\$nrconf{restart} = 'a';/g" /etc/needrestart/needrestart.conf 2>/dev/null || true
export DEBIAN_FRONTEND=noninteractive
export NEEDRESTART_MODE=a

# 3. Add 2 GB Swap (prevents Next.js 15 TypeScript build OOM on 512MB-1GB instances)
if [ ! -f /swapfile ]; then
    echo "💾 Allocating 2 GB swapfile for Next.js production builds..."
    sudo fallocate -l 2G /swapfile || sudo dd if=/dev/zero of=/swapfile bs=1M count=2048
    sudo chmod 600 /swapfile
    sudo mkswap /swapfile
    sudo swapon /swapfile
    if ! grep -q "/swapfile" /etc/fstab; then
        echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab > /dev/null
    fi
fi

# 4. Install OS packages & Node.js 20 LTS
echo "📦 Installing Nginx, Certbot, Git, and Node.js 20 LTS..."
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y \
    -o Dpkg::Options::="--force-confdef" \
    -o Dpkg::Options::="--force-confold" \
    curl git nginx ufw certbot python3-certbot-nginx dnsutils

if ! command -v node >/dev/null 2>&1 || [ "$(node -v | cut -d. -f1 | tr -d 'v')" -lt 20 ]; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y nodejs
fi

echo "✅ Node $(node -v) / npm $(npm -v) ready."

# 5. Clone or update repository
APP_DIR="/var/www/shaanbelchada"
sudo mkdir -p "$APP_DIR"
sudo chown -R "$USER:$USER" "$APP_DIR"

if [ ! -d "$APP_DIR/.git" ]; then
    echo "📥 Cloning shaanbelchada2/shaanbelchada-site..."
    git clone https://github.com/shaanbelchada2/shaanbelchada-site.git "$APP_DIR"
else
    echo "🔄 Pulling latest main branch..."
    cd "$APP_DIR" && git fetch origin && git checkout main && git pull origin main
fi

cd "$APP_DIR"
mkdir -p public/uploads scripts
[ -f /tmp/setup_aws.sh ] && cp /tmp/setup_aws.sh "$APP_DIR/scripts/setup_aws.sh" && chmod +x "$APP_DIR/scripts/setup_aws.sh"
[ -f /tmp/activate_ssl.sh ] && cp /tmp/activate_ssl.sh "$APP_DIR/scripts/activate_ssl.sh" && chmod +x "$APP_DIR/scripts/activate_ssl.sh"

# 6. Configure .env.local (preserve existing credentials if already created)
if [ ! -f "$APP_DIR/.env.local" ]; then
    ADMIN_USER="${ADMIN_USERNAME:-admin}"
    ADMIN_PASS="${ADMIN_PASSWORD:-ShaanStudio2026!}"
    cat << EOF > "$APP_DIR/.env.local"
ADMIN_USERNAME=${ADMIN_USER}
ADMIN_PASSWORD=${ADMIN_PASS}
EOF
    chmod 600 "$APP_DIR/.env.local"
    echo "🔐 Created .env.local for /admin"
fi

# 7. Install dependencies and build Next.js 15 app
echo "🏗️ Building Next.js production bundle..."
npm ci
NODE_OPTIONS="--max-old-space-size=1536" npm run build

# 8. Configure systemd service
SERVICE_USER="$(whoami)"
NODE_NPM_BIN="$(command -v npm)"
sudo tee /etc/systemd/system/shaanbelchada.service > /dev/null << EOF
[Unit]
Description=Shaan Belchada Official Website (Next.js)
After=network.target

[Service]
Type=simple
User=${SERVICE_USER}
WorkingDirectory=${APP_DIR}
Environment=NODE_ENV=production
Environment=PORT=3000
ExecStart=${NODE_NPM_BIN} run start
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable shaanbelchada
sudo systemctl restart shaanbelchada

# 9. Configure Nginx Reverse Proxy (HTTP + ACME webroot + /uploads static serving)
sudo mkdir -p /var/www/certbot
sudo chown -R www-data:www-data /var/www/certbot
sudo chmod 755 /var/www/certbot

sudo tee /etc/nginx/sites-available/shaanbelchada > /dev/null << 'EOF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name www.shaanbelchada.com shaanbelchada.com _;

    client_max_body_size 15M;

    location ^~ /.well-known/acme-challenge/ {
        default_type "text/plain";
        root /var/www/certbot;
    }

    location /uploads/ {
        alias /var/www/shaanbelchada/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

sudo rm -f /etc/nginx/sites-enabled/default
sudo ln -sf /etc/nginx/sites-available/shaanbelchada /etc/nginx/sites-enabled/shaanbelchada
sudo nginx -t
sudo systemctl restart nginx

# 10. Open local firewall ports
sudo ufw allow 22/tcp 2>/dev/null || true
sudo ufw allow 80/tcp 2>/dev/null || true
sudo ufw allow 443/tcp 2>/dev/null || true

# 11. Attempt automatic SSL activation if DNS already points to this instance
PUBLIC_IP=$(curl -4 -s ifconfig.me || curl -4 -s icanhazip.com || echo "13.233.72.171")
RESOLVED_WWW=$(dig +short www.shaanbelchada.com | tail -n1 || true)

echo "=========================================================="
echo "✅ SHAAN BELCHADA SERVER IS LIVE ON HTTP: http://${PUBLIC_IP}/"
echo "=========================================================="

if [ "$RESOLVED_WWW" = "$PUBLIC_IP" ]; then
    echo "🔒 DNS already resolves to ${PUBLIC_IP}! Provisioning Let's Encrypt SSL..."
    bash "$APP_DIR/scripts/activate_ssl.sh" || true
else
    echo "⏳ DNS for www.shaanbelchada.com currently resolves to '${RESOLVED_WWW:-none}' (expected ${PUBLIC_IP})."
    echo "👉 Point @ and www A-records at Name.com to ${PUBLIC_IP}, then run:"
    echo "   bash /var/www/shaanbelchada/scripts/activate_ssl.sh"
fi
