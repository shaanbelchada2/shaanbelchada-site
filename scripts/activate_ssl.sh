#!/usr/bin/env bash
# ==============================================================================
# Shaan Belchada Official Website - Dual-Environment SSL & Nginx Routing Script
# Production (3000): https://www.shaanbelchada.com & shaanbelchada.com
# Development (3001): https://dev.shaanbelchada.com (when DNS active) & http://13.233.72.171
# ==============================================================================
set -e

EMAIL="${CERTBOT_EMAIL:-admin@shaanbelchada.com}"
PUBLIC_IP=$(curl -4 -s ifconfig.me || curl -4 -s icanhazip.com || echo "13.233.72.171")
RESOLVED_DEV=$(dig @ns1psw.name.com +short dev.shaanbelchada.com A | tail -n1 || dig +short dev.shaanbelchada.com A | tail -n1 || true)

sudo mkdir -p /var/www/certbot
sudo chown -R www-data:www-data /var/www/certbot

HAS_DEV_SSL=false
if [ "$RESOLVED_DEV" = "$PUBLIC_IP" ]; then
    echo "🔒 Requesting/expanding Let's Encrypt SSL for www, apex, AND dev.shaanbelchada.com..."
    sudo certbot certonly --webroot -w /var/www/certbot --expand \
        -d www.shaanbelchada.com -d shaanbelchada.com -d dev.shaanbelchada.com \
        --non-interactive --agree-tos -m "$EMAIL" \
        --deploy-hook "systemctl reload nginx"
    HAS_DEV_SSL=true
else
    echo "🔒 Ensuring Let's Encrypt SSL for www.shaanbelchada.com & shaanbelchada.com..."
    sudo certbot certonly --webroot -w /var/www/certbot \
        -d www.shaanbelchada.com -d shaanbelchada.com \
        --non-interactive --agree-tos -m "$EMAIL" --keep-until-expiring \
        --deploy-hook "systemctl reload nginx"
fi

CERT_DIR="/etc/letsencrypt/live/www.shaanbelchada.com"
if ! sudo test -d "$CERT_DIR"; then
    CERT_DIR="/etc/letsencrypt/live/shaanbelchada.com"
fi

# Build Nginx configuration
cat << EOF | sudo tee /etc/nginx/sites-available/shaanbelchada > /dev/null
# ==============================================================================
# 1. PRODUCTION HTTP -> CANONICAL HTTPS REDIRECT
# ==============================================================================
server {
    listen 80;
    listen [::]:80;
    server_name www.shaanbelchada.com shaanbelchada.com;

    location ^~ /.well-known/acme-challenge/ {
        default_type "text/plain";
        root /var/www/certbot;
    }

    location / {
        return 301 https://www.shaanbelchada.com\$request_uri;
    }
}

# ==============================================================================
# 2. DEVELOPMENT / STAGING HTTP (http://13.233.72.171 & http://dev.shaanbelchada.com)
# ==============================================================================
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name dev.shaanbelchada.com _;

    client_max_body_size 15M;
    add_header X-Robots-Tag "noindex, nofollow" always;

    location ^~ /.well-known/acme-challenge/ {
        default_type "text/plain";
        root /var/www/certbot;
    }
EOF

if [ "$HAS_DEV_SSL" = true ]; then
cat << 'EOF' | sudo tee -a /etc/nginx/sites-available/shaanbelchada > /dev/null

    location / {
        if ($host = dev.shaanbelchada.com) {
            return 301 https://dev.shaanbelchada.com$request_uri;
        }
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /uploads/ {
        alias /var/www/shaanbelchada-development/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        access_log off;
    }
}
EOF
else
cat << 'EOF' | sudo tee -a /etc/nginx/sites-available/shaanbelchada > /dev/null

    location /uploads/ {
        alias /var/www/shaanbelchada-development/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3001;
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
fi

if [ "$HAS_DEV_SSL" = true ]; then
cat << EOF | sudo tee -a /etc/nginx/sites-available/shaanbelchada > /dev/null

# ==============================================================================
# 3. DEVELOPMENT / STAGING HTTPS (https://dev.shaanbelchada.com -> Port 3001)
# ==============================================================================
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name dev.shaanbelchada.com;

    ssl_certificate ${CERT_DIR}/fullchain.pem;
    ssl_certificate_key ${CERT_DIR}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    client_max_body_size 15M;
    add_header X-Robots-Tag "noindex, nofollow" always;

    location /uploads/ {
        alias /var/www/shaanbelchada-development/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
fi

cat << EOF | sudo tee -a /etc/nginx/sites-available/shaanbelchada > /dev/null

# ==============================================================================
# 4. BARE APEX HTTPS -> CANONICAL WWW REDIRECT
# ==============================================================================
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name shaanbelchada.com;

    ssl_certificate ${CERT_DIR}/fullchain.pem;
    ssl_certificate_key ${CERT_DIR}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    return 301 https://www.shaanbelchada.com\$request_uri;
}

# ==============================================================================
# 5. PRODUCTION HTTPS (https://www.shaanbelchada.com -> Port 3000)
# ==============================================================================
server {
    listen 443 ssl http2 default_server;
    listen [::]:443 ssl http2 default_server;
    server_name www.shaanbelchada.com;

    ssl_certificate ${CERT_DIR}/fullchain.pem;
    ssl_certificate_key ${CERT_DIR}/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    client_max_body_size 15M;

    location /uploads/ {
        alias /var/www/shaanbelchada/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

sudo nginx -t
sudo systemctl reload nginx

echo "=========================================================="
echo "✨ PRODUCTION LIVE:  https://www.shaanbelchada.com"
if [ "$HAS_DEV_SSL" = true ]; then
    echo "🛠️ DEVELOPMENT LIVE: https://dev.shaanbelchada.com (and http://${PUBLIC_IP})"
else
    echo "🛠️ DEVELOPMENT LIVE: http://${PUBLIC_IP} (add 'dev' A-record -> ${PUBLIC_IP} for https://dev.shaanbelchada.com)"
fi
echo "=========================================================="
