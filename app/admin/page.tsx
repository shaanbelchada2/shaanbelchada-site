import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { pressAssets } from '@/lib/content';
import { getContent } from '@/lib/cms';
import AdminPanel from '@/components/AdminPanel';

export const metadata: Metadata = {
  title: 'Team Admin',
  robots: { index: false, follow: false },
};

// Always render fresh so the team sees their latest saves.
export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const content = await getContent();
  const { theme } = content;
  const themeVars = {
    '--bg': theme.bg,
    '--bg-2': theme.bg2,
    '--panel': theme.panel,
    '--red': theme.accent,
    '--red-hot': theme.accentHot,
    '--cream': theme.ink,
    '--ash': theme.muted,
  } as CSSProperties;

  return (
    <div className="adm site-theme-root" data-radius={theme.radius} style={themeVars}>
      <header className="adm-top">
        <div className="adm-brand">
          <Image src="/images/sb-monogram-white.png" alt="" width={30} height={30} />
          <span className="display">Shaan Belchada · Team Admin</span>
        </div>
        <div className="adm-top-actions">
          {content.updatedAt && (
            <span className="adm-updated">Last update: {new Date(content.updatedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
          )}
          <Link className="pk-btn" href="/">
            ← Public site
          </Link>
          <form method="post" action="/api/admin/logout" style={{ display: 'inline' }}>
            <button className="pk-btn red" type="submit">
              Log out
            </button>
          </form>
        </div>
      </header>

      <div className="adm-wrap">
        <AdminPanel content={content} />

        {/* 06 — DOWNLOADS */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">07</span>
            <span className="pk-blk-l">Press Assets · downloads</span>
          </div>
          <div className="adm-assets">
            {pressAssets.map((a) => (
              <a className="achip adm-chip" key={a.name} href={a.file} download>
                <span className="achip-name">
                  {a.name} <span>↓</span>
                </span>
                <span className="achip-spec">{a.spec}</span>
              </a>
            ))}
          </div>
        </section>

        {/* 07 — QUICK LINKS */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">08</span>
            <span className="pk-blk-l">Quick links</span>
          </div>
          <div className="adm-links">
            <Link className="pk-btn" href="/press-kit">
              Full Press Kit (web)
            </Link>
            <a className="pk-btn" href="/press/Shaan-Belchada-Press-Kit.pdf" download>
              Press Kit PDF ↓
            </a>
            <a className="pk-btn" href={content.links.spotify} target="_blank" rel="noopener">
              Spotify
            </a>
            <a className="pk-btn" href={content.links.youtube} target="_blank" rel="noopener">
              YouTube
            </a>
            <a className="pk-btn" href={content.links.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
          </div>
          <p className="adm-fine">
            Text, pictures, reels and contact saved here go live on the public site within seconds — no developer needed.
            For bigger changes (new album, new sections), contact your site manager.
          </p>
        </section>
      </div>
    </div>
  );
}
