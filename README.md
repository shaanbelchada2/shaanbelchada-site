# Shaan Belchada — Official Website & Press Kit

Live: **https://shaanbelchada.com** · Fallback: https://shaanbelchada.vercel.app

Next.js 15 (App Router) + TypeScript, deployed on Vercel. Managed by Jason Zac
on behalf of the artist; the family/team edits day-to-day content through the
built-in admin — no code required.

---

## Who does what

- **Family / team** → edit text, photos, Instagram reels and contact details at
  **/admin** (see below). Changes go live in seconds. They never touch code.
- **Us (Jason)** → own the GitHub repo + Vercel project, ship code/design changes,
  keep it running.

## The admin CMS

- URL: **https://shaanbelchada.com/admin**
- Login: username `shaanteam` (password stored in Vercel env `ADMIN_PASSWORD`).
- Editable live: hero tagline, About paragraphs + pull quote, the three press
  bios, all six images (3 hero panels, 2 covers, press photo), up to 6 Instagram
  reels, and the manager contact. Saves write to Vercel Blob and revalidate the
  site instantly.
- To change the password/username: update `ADMIN_PASSWORD` / `ADMIN_USERNAME` in
  Vercel → Project → Settings → Environment Variables, then redeploy.

## Deploying

**GitHub is the source of truth. Push to `main` → Vercel auto-deploys to production.**

```bash
git add -A && git commit -m "…" && git push
# Vercel builds from GitHub and promotes to shaanbelchada.com automatically
```

Manual deploy (fallback): `vercel --prod --yes` from this folder.

## Local development

```bash
npm install
vercel env pull .env.local   # pulls ADMIN_* + BLOB_READ_WRITE_TOKEN (do NOT commit)
npm run dev                  # http://localhost:3000
```

`.env.local` is gitignored and must never be committed.

## Editing site content in code

Everything is data-driven from **`lib/content.ts`** (the code defaults) — age,
release list, links, instruments, genres, bios. The CMS in `lib/cms.ts` layers
team overrides (stored in Vercel Blob) on top of these defaults at runtime.

- Bump the artist's age → `artist.age`
- New release → add to `releases[]`
- New/changed links → `links`

## Infrastructure (all under Jason's accounts)

| Piece | Where |
|---|---|
| Code | GitHub `jasonzacmusic/shaanbelchada` (private) |
| Hosting | Vercel `jasonzacmusics-projects/shaanbelchada` |
| Domain | `shaanbelchada.com` (registrar: name.com, owned by the family) → points to Vercel |
| CMS storage | Vercel Blob store `shaan-content` |
| Live data | YouTube feed pulled from channel RSS hourly (no API key) |

## Key facts / gotchas

- Album covers **must** keep `height: auto` in CSS — `next/image` emits a fixed
  `height` attribute that otherwise overrides `aspect-ratio` and stretches them.
- OG image URL is absolute (`site.shareBase`) so social previews resolve.
- Next pinned ≥ 15.5.20 (earlier 15.1.x/15.5.4 had CVE-2025-66478).
