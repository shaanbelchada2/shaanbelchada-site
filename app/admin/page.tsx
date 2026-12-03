import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { pressAssets } from '@/lib/content';
import { getContent, getThemeStyle } from '@/lib/cms';
import AdminPanel from '@/components/AdminPanel';
import PromoteButton from '@/components/PromoteButton';

export const metadata: Metadata = {
  title: 'Team Admin',
  robots: { index: false, follow: false },
};

// Always render fresh so the team sees their latest saves.
export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const content = await getContent();
  const { theme } = content;
  const themeVars = getThemeStyle(theme);
  const isDev = process.env['APP_ENV'] === 'development';

  return (
    <div className="adm site-theme-root" data-preset={theme.preset} data-radius={theme.radius} style={themeVars}>
      <header className="adm-top">
        <div className="adm-brand">
          <Image src="/images/sb-monogram-white.png" alt="" width={30} height={30} />
          <span className="display">Shaan Belchada · Team Admin</span>
          {isDev && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                padding: '4px 10px',
                borderRadius: 9999,
                background: 'rgba(245, 158, 11, 0.16)',
                border: '1px solid rgba(245, 158, 11, 0.55)',
                color: '#fbbf24',
              }}
            >
              Dev / Staging
            </span>
          )}
        </div>
        <div className="adm-top-actions">
          {content.updatedAt && (
            <span className="adm-updated">Last update: {new Date(content.updatedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
          )}
          {isDev && <PromoteButton />}
          <Link className="pk-btn" href="/">
            ← {isDev ? 'Dev site' : 'Public site'}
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
              <a className="epk-dl-chip" key={a.name} href={a.file} download>
                <div>
                  <b>{a.name}</b>
                  <span>{a.spec}</span>
                </div>
                <i>↓</i>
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
