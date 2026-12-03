'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Release } from '@/lib/content';
import BrandIcon from './BrandIcon';
import type { ImageFrame, SiteImages, SiteLinks } from '@/lib/cmsTypes';

export default function Music({
  releases,
  images,
  imageFrames,
  links,
  heading = 'The music so far',
}: {
  releases: Release[];
  images: SiteImages;
  imageFrames?: Partial<Record<keyof SiteImages, ImageFrame>>;
  links: SiteLinks;
  heading?: string;
}) {
  const [openSlug, setOpenSlug] = useState<string | null>(releases[0]?.slug ?? null);

  const slotFor = (r: Release): keyof SiteImages | null =>
    r.slug === 'echoes-of-the-undiscovered-earth'
      ? 'coverEchoes'
      : r.slug === 'the-harrowing'
        ? 'coverHarrowing'
        : r.slug === 'words-on-a-paper'
          ? 'coverWordsOnPaper'
          : null;

  const coverFor = (r: Release) => {
    const slot = slotFor(r);
    if (slot && images[slot]) return images[slot];
    return r.cover;
  };

  return (
    <section id="music" className="music-sec">
      <div className="wrap">
        <div className="chapter">
          <span className="chapter-n">03</span>
          <span className="chapter-l">Discography</span>
        </div>
        <h2 className="h2 display" data-scrub="up">{heading}</h2>

        <div className="disc-grid">
          {releases.map((r, i) => {
            const coverSrc = coverFor(r);
            const slot = slotFor(r);
            const frame = slot ? imageFrames?.[slot] : undefined;
            const isOpen = openSlug === r.slug;

            return (
              <article className={`disc-card${isOpen ? ' expanded' : ''}`} data-scrub="drop" data-scrub-offset={i * 0.08} key={r.slug}>
                <div className="disc-art-wrap">
                  {r.badge && <span className="disc-badge">{r.badge}</span>}
                  {coverSrc ? (
                    <a
                      className="cover-link"
                      href={r.spotify || '#contact'}
                      target={r.spotify ? '_blank' : undefined}
                      rel={r.spotify ? 'noopener' : undefined}
                      data-cursor="PLAY"
                    >
                      <Image
                        src={coverSrc}
                        alt={`${r.title} — cover art`}
                        width={800}
                        height={800}
                        style={
                          frame
                            ? {
                                objectPosition: `${frame.posX}% ${frame.posY}%`,
                                objectFit: frame.fit,
                                transform: frame.zoom !== 1 ? `scale(${frame.zoom})` : undefined,
                              }
                            : undefined
                        }
                      />
                      <span className="cover-listen">
                        <span className="cover-play" />
                        {r.spotify ? 'Listen on Spotify' : 'Preview'}
                      </span>
                    </a>
                  ) : (
                    <div className="wp-art">
                      <div className="wp-t">{r.title}</div>
                      <div className="wp-rule" />
                      <div className="wp-y">{r.date}</div>
                    </div>
                  )}
                </div>

                <div className="disc-body">
                  <div className="release-meta">
                    {r.kind} · {r.date}
                    {r.trackCount ? ` · ${r.trackCount} Tracks` : ''}
                  </div>
                  <h3 className="disc-title display">{r.title}</h3>
                  <p className="disc-desc">{r.desc}</p>

                  {(r.tracks?.length || r.spotifyEmbed) && (
                    <div className="disc-dropdown">
                      <button
                        type="button"
                        className="disc-drop-btn"
                        aria-expanded={isOpen}
                        onClick={() => setOpenSlug(isOpen ? null : r.slug)}
                      >
                        <span>{isOpen ? 'Hide Tracklist & Player' : `Tracklist & Player (${r.tracks?.length ?? 0})`}</span>
                        <i>{isOpen ? '▴' : '▾'}</i>
                      </button>

                      {isOpen && (
                        <div className="disc-drop-panel">
                          {r.tracks && r.tracks.length > 0 && (
                            <div className="disc-tracks">
                              {r.tracks.map((t, ti) => (
                                <span className="track" key={`${r.slug}-${ti}-${t}`}>
                                  <b>{String(ti + 1).padStart(2, '0')}</b>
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
                              style={{ width: '100%', borderRadius: 12, border: 0, marginTop: 8 }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="disc-foot">
                  {r.spotify && (
                    <a className="rl rl-ico spotify" href={r.spotify} target="_blank" rel="noopener" data-cursor="OPEN">
                      <BrandIcon brand="spotify" size={15} /> Spotify
                    </a>
                  )}
                  {r.status === 'out' ? (
                    <a className="rl rl-ico apple" href={links.appleMusic} target="_blank" rel="noopener" data-cursor="OPEN">
                      <BrandIcon brand="apple" size={15} /> Apple Music
                    </a>
                  ) : (
                    <a className="rl" href="#contact" data-cursor="OPEN">
                      Press enquiries →
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
