# Shaan Belchada — Official Website & Electronic Press Kit

Next.js 15 (App Router) + TypeScript website, `/photos` gallery, `/press-kit` + print-ready PDF, and built-in `/admin` studio customizer.

---

## Quick Start (Local or AWS Server)

```bash
git clone https://github.com/shaanbelchada2/shaanbelchada-site.git
cd shaanbelchada-site

# 1. Install dependencies
npm install

# 2. Configure admin credentials (.env.local is gitignored)
cp .env.example .env.local
# Edit .env.local and set ADMIN_USERNAME and ADMIN_PASSWORD

# 3. Build & start production server (port 3000)
npm run build
npm run start
```

For local development with hot reload:

```bash
npm run dev
```

---

## Hosting on AWS

### Option A — AWS EC2 / Lightsail (Node.js + PM2)
1. Install Node.js 20+ LTS on your instance.
2. Clone the repository, copy `.env.example` to `.env.local`, and set `ADMIN_USERNAME` + `ADMIN_PASSWORD`.
3. Build and run under PM2:
   ```bash
   npm ci
   npm run build
   npx pm2 start npm --name "shaanbelchada" -- start
   npx pm2 save
   ```
4. Point Nginx / Caddy or an AWS Application Load Balancer (HTTPS 443) to `http://127.0.0.1:3000`.
   - Edits and uploads made in `/admin` automatically persist on disk in `.local-cms.json` and `public/uploads/`.

### Option B — AWS Amplify Hosting (Managed Next.js SSR)
1. Open **AWS Amplify Console** → **Create new app** → connect **GitHub** → select `shaanbelchada2/shaanbelchada-site` (`main` branch).
2. Amplify automatically detects **Next.js — SSR**.
3. Under **Environment variables**, add `ADMIN_USERNAME` and `ADMIN_PASSWORD`.
4. Save and deploy, then attach your custom domain (`shaanbelchada.com`) under **Hosting → Custom domains**.

---

## Key Routes
- `/` — Official Website (Hero, Story & Instruments, Discography, Videos, Press Showcase, Contact)
- `/photos` — Curated Photography Gallery by Instrument
- `/press-kit` — Official Electronic Press Kit
- `/press/Shaan-Belchada-Press-Kit.pdf` — Print-ready 6-page A4 Press Kit PDF
- `/admin` — Live Theme, Layout, Text, Discography & Gallery Customizer
