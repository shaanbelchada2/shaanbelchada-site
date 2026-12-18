# Shaan Belchada Site - Agent Operational Guidelines & Rules

## 🌿 Strict Dev-First & Promotion Rules
1. **ALL Development Happens ONLY on Development (`https://dev.shaanbelchada.com`)**:
   - Primary local Git branch: `development`.
   - Every code modification, UI change, theme update, or bug fix MUST be deployed **exclusively** to the **Development environment** (`/var/www/shaanbelchada-development`, systemd service `shaanbelchada-development` on port `3001` → **`https://dev.shaanbelchada.com`**) using `bash scripts/deploy_dev.sh` locally, **or** by committing directly to the `development` branch on GitHub (which automatically runs `.github/workflows/deploy-dev.yml` to verify the build and deploy to `https://dev.shaanbelchada.com`).
   - **NEVER** modify, rsync, rebuild, or restart Production (`/var/www/shaanbelchada`, systemd service `shaanbelchada` on port `3000` → **`https://www.shaanbelchada.com`**) during normal development.
   - Always preserve live `.env.local`, `.local-cms.json`, and `public/uploads/`.

2. **Promotion to Production ONLY on Explicit User Instruction**:
   - **DO NOT** move changes to Production unless the user explicitly says **"promote to production"** (or *"deploy to production"* / *"publish live"*).
   - When explicitly instructed to promote code to production, run:
     `ssh ubuntu@13.233.72.171 'bash /var/www/shaanbelchada-development/scripts/promote_to_production.sh'`
     (Add `--with-cms` only if the user also wants Dev `.local-cms.json` and `public/uploads/` copied to Production; otherwise team members can also use the **Promote to Prod ↑** button inside `https://dev.shaanbelchada.com/admin`.)

3. **Security & Secrets**:
   - Never commit `.env.local` or `.local-cms.json`.
