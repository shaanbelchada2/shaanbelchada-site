import Image from 'next/image';
import { releases } from '@/lib/content';
import BrandIcon from './BrandIcon';
import type { SiteImages, SiteLinks } from '@/lib/cms';

export default function Music({ images, links }: { images: SiteImages; links: SiteLinks }) {
  const coverFor = (slug: string, fallback?: string) =>
    slug === 'echoes-of-the-undiscovered-earth' ? images.coverEchoes : slug === 'the-harrowing' ? images.coverHarrowing : fallback;
  return (
    <section id="music" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">02</span>
          <span className="chapter-l">Discography</span>
        </div>
        <h2 className="h2 display rv">
          The music <em>so far</em>
        </h2>

        {releases.map((r, i) => (
          <div className="release rv" key={r.slug}>
            <div className="release-art">
              <div className="num">{r.status === 'coming' ? String(i).padStart(2, '0') : r.kind.includes('EP') ? 'EP' : String(i + 1).padStart(2, '0')}</div>
              {r.badge && r.status !== 'coming' && <div className="release-badge">{r.badge}</div>}
              {r.cover ? (
                <a className="cover-link" href={r.spotify} target="_blank" rel="noopener">
                  <Image src={coverFor(r.slug, r.cover) ?? r.cover!} alt={`${r.title} — cover art`} width={800} height={800} />
                  <span className="cover-listen">
                    <span className="cover-play" />
                    Listen on Spotify
                  </span>
                </a>
              ) : (
                <div className="wp-art">
                  <div className="wp-t">Words<br />on a Paper</div>
                  <div className="wp-rule" />
                  <div className="wp-y">Coming 2026</div>
                </div>
              )}
            </div>

            <div>
              <div className="release-meta">
                {r.kind} · {r.date}
                {r.trackCount ? ` · ${r.trackCount} Tracks` : ''}
              </div>
              <h3 className="release-title display">{r.title}</h3>
              <p className="release-desc">{r.desc}</p>

              {r.tracks && (
                <div className="tracklist">
                  {r.tracks.map((t, ti) => (
                    <span className="track" key={t}>
                      <b>{ti + 1}</b>
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {r.spotifyEmbed && (
                <iframe
                  src={`https://open.spotify.com/embed/album/${r.spotifyEmbed}?utm_source=generator&theme=0`}
                  height={152}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`${r.title} on Spotify`}
                />
              )}

              <div className="release-links">
                {r.spotify && (
                  <a className="rl rl-ico spotify" href={r.spotify} target="_blank" rel="noopener">
                    <BrandIcon brand="spotify" size={15} /> Spotify
                  </a>
                )}
                {r.status === 'out' ? (
                  <a className="rl rl-ico apple" href={links.appleMusic} target="_blank" rel="noopener">
                    <BrandIcon brand="apple" size={15} /> Apple Music
                  </a>
                ) : (
                  <a className="rl" href="#contact">
                    Press &amp; preview enquiries →
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
