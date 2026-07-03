import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { bios, pressAssets, links, contact, instagram, artist } from '@/lib/content';
import CopyButton from '@/components/CopyButton';

export const metadata: Metadata = {
  title: 'Team Admin',
  robots: { index: false, follow: false },
};

const CONTENT_GUIDE: [string, string][] = [
  ['Age / year', 'lib/content.ts → artist.age & artist.pressKitYear'],
  ['New release', 'lib/content.ts → releases[] (title, date, tracks, Spotify ID)'],
  ['Instagram reels (inline embeds)', 'lib/content.ts → instagram.reels — paste up to 6 post/reel URLs'],
  ['Links & handles', 'lib/content.ts → links'],
  ['Manager contact', 'lib/content.ts → contact'],
];

export default function AdminDashboard() {
  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-brand">
          <Image src="/images/sb-monogram-white.png" alt="" width={30} height={30} />
          <span className="display">Shaan Belchada · Team Admin</span>
        </div>
        <div className="adm-top-actions">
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
        {/* READY-TO-USE PRESS KIT */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">01</span>
            <span className="pk-blk-l">Ready-to-use Press Kit · copy &amp; paste</span>
          </div>
          {[
            { label: 'Short Bio · One Line', text: bios.short },
            { label: 'Full Bio · ~100 Words', text: bios.full },
            { label: 'Caption Bio · Social / Programmes', text: bios.caption },
          ].map((b) => (
            <div className="pk-bio-card" key={b.label}>
              <div className="pk-bio-head">
                <span className="pk-bio-label">{b.label}</span>
                <CopyButton text={b.text} />
              </div>
              <p className="pk-bio-body">{b.text}</p>
            </div>
          ))}
        </section>

        {/* ASSETS */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">02</span>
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

        {/* INSTAGRAM MANAGER */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">03</span>
            <span className="pk-blk-l">Instagram · inline embeds</span>
          </div>
          <div className="adm-note">
            <p>
              The public “Latest” section currently shows the <b>live profile embed</b>
              {instagram.reels.length > 0 && <> plus {instagram.reels.length} pinned reel(s)</>}. To pin up to six
              playable reels: open a reel on Instagram → <b>Share → Copy link</b> → send the links to your site manager
              (or paste them into <code>lib/content.ts → instagram.reels</code>). They appear inline and play on the page.
            </p>
          </div>
        </section>

        {/* CONTENT GUIDE */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">04</span>
            <span className="pk-blk-l">Updating the site · where things live</span>
          </div>
          <table className="adm-table">
            <tbody>
              {CONTENT_GUIDE.map(([what, where]) => (
                <tr key={what}>
                  <td>{what}</td>
                  <td>
                    <code>{where}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="adm-fine">
            Current: age {artist.age} · kit year {artist.pressKitYear}. Every change redeploys automatically once pushed.
          </p>
        </section>

        {/* QUICK LINKS */}
        <section className="adm-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">05</span>
            <span className="pk-blk-l">Quick links</span>
          </div>
          <div className="adm-links">
            <Link className="pk-btn" href="/press-kit">
              Full Press Kit (web)
            </Link>
            <a className="pk-btn" href="/press/Shaan-Belchada-Press-Kit.pdf" download>
              Press Kit PDF ↓
            </a>
            <a className="pk-btn" href={links.spotify} target="_blank" rel="noopener">
              Spotify Artist
            </a>
            <a className="pk-btn" href={links.youtube} target="_blank" rel="noopener">
              YouTube
            </a>
            <a className="pk-btn" href={links.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
          </div>
          <p className="adm-fine">
            Manager on file: {contact.managerName} · {contact.phone} · {contact.email}
          </p>
        </section>
      </div>
    </div>
  );
}
