'use client';

import { useState } from 'react';
import Image from 'next/image';
import { awardTrack, type Release } from '@/lib/content';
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
  const [collapsedSlugs, setCollapsedSlugs] = useState<Record<string, boolean>>({});

  const toggleSlug = (slug: string) =>
    setCollapsedSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));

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
          <span className="chapter-l">Discography &amp; Featured Single</span>
        </div>
        <h2 className="h2 display" data-scrub="up">{heading}</h2>

        {/* IFP Track of the Year (Rock) — Playable Single Spotlight */}
        <article className="award-track-card" id="monster-inside" data-scrub="up">
          <div className="award-track-copy">
            <span className="award-track-pill">
              ★ IFP Festival Winner · {awardTrack.award}
            </span>
            <h3 className="display award-track-title">{awardTrack.title}</h3>
            <p className="award-track-desc">{awardTrack.desc}</p>
            <div className="award-track-actions">
              <a
                className="rl rl-ico spotify"
                href={awardTrack.spotifyUrl}
                target="_blank"
                rel="noopener"
                data-cursor="PLAY"
              >
                <BrandIcon brand="spotify" size={15} /> Stream on Spotify →
              </a>
            </div>
          </div>
          <div className="award-track-player">
            <iframe
              src={`https://open.spotify.com/embed/track/${awardTrack.spotifyTrackId}?utm_source=generator&theme=0`}
              height={152}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title={`${awardTrack.title} — IFP Track of the Year (Rock) on Spotify`}
            />
          </div>
        </article>

        <div className="disc-grid">
          {releases.map((r, i) => {
            const coverSrc = coverFor(r);
            const slot = slotFor(r);
            const frame = slot ? imageFrames?.[slot] : undefined;
            const isOpen = !collapsedSlugs[r.slug];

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
                      data-cursor={r.spotify ? 'PLAY' : 'JAN 2027'}
                    >
                      <Image
                        src={coverSrc}
                        alt={`${r.title} by Shaan Belchada (${r.kind}, ${r.date}) — Official Cover Art`}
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
                        {r.spotify && <span className="cover-play" />}
                        {r.spotify ? 'Listen on Spotify' : `Coming ${r.date}`}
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

                  {(r.tracks?.length || r.spotifyEmbed) ? (
                    <div className="disc-dropdown">
                      <button
                        type="button"
                        className="disc-drop-btn"
                        aria-expanded={isOpen}
                        onClick={() => toggleSlug(r.slug)}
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
                  ) : (
                    <div className="disc-upcoming-specs">
                      <div className="disc-up-head">Album Highlights</div>
                      <div className="disc-tracks">
                        <span className="track">
                          <b>01</b> Singer-Songwriter &amp; Vocal Debut
                        </span>
                        <span className="track">
                          <b>02</b> Concept Album · Merchant Records
                        </span>
                        <span className="track">
                          <b>03</b> Smooth Vocals · Jazz Piano · 8-String Metal
                        </span>
                        <span className="track">
                          <b>04</b> Written, Sung, Played &amp; Produced Solo
                        </span>
                        <span className="track">
                          <b>05</b> Worldwide Release · {r.date}
                        </span>
                      </div>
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
