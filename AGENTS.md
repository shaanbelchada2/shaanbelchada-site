# Shaan Belchada Site - Agent Operational Guidelines & Rules

## 🌿 Environment & Branching Rules
1. **Primary Working Branch is `development` (Remote Dev Server First)**:
   - ALL code modifications, feature developments, theme additions, bug fixes, and UI enhancements MUST be made on the `development` branch and deployed directly to the **Development environment** (`/var/www/shaanbelchada-development`, service `shaanbelchada-development` on port `3001`, accessible at `https://dev.shaanbelchada.com/` and `http://13.233.72.171/`).
   - Never make direct edits or deployments to Production (`/var/www/shaanbelchada`, service `shaanbelchada` on port `3000`, `https://www.shaanbelchada.com/`) unless explicitly asked to promote.
   - Preserve live `.env.local`, `.local-cms.json`, and `public/uploads/` during code deployments.

2. **Promotion to Production Protocol**:
   - **Code & Build Promotion:** Only promote code when the user explicitly requests: *"promote to production"*, *"deploy to production"*, or *"publish live"*. Run `bash /var/www/shaanbelchada-development/scripts/promote_to_production.sh` on `ubuntu@13.233.72.171` (pass `--with-cms` if CMS content & uploads from Dev should also be promoted).
   - **Admin CMS Content Promotion:** Team members can also promote Dev `/admin` content & uploaded photos directly from the **Promote to Prod ↑** button inside Dev `/admin`.

3. **Security & Secrets**:
   - Never commit `.env.local` or `.local-cms.json`.
