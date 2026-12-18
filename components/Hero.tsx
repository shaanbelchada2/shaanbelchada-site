'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { artist, stats } from '@/lib/content';
import HeroStage, { HERO_SCENES } from './HeroStage';
import { DEFAULT_HERO_MOTION, type HeroMotion, type ImageFrame, type SiteImages, type SiteLinks, type SiteText } from '@/lib/cmsTypes';

export default function Hero({
  text,
  images,
  imageFrames,
  heroMotion,
  links,
}: {
  text: SiteText;
  images: SiteImages;
  imageFrames?: Partial<Record<keyof SiteImages, ImageFrame>>;
  heroMotion?: HeroMotion;
  links: SiteLinks;
}) {
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const motion = heroMotion ?? DEFAULT_HERO_MOTION;
  const crossfadeMs = Math.max(2500, Math.round(motion.slideIntervalSec * 1000));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIntroDone(true);
      return;
    }
    const timer = window.setTimeout(() => setIntroDone(true), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setScene((s) => (s + 1) % HERO_SCENES.length);
    }, crossfadeMs);
    return () => window.clearInterval(id);
  }, [paused, crossfadeMs]);

  return (
    <header className="hero cinema-hero entered" id="hero">
      {/* Custom SB Monogram Intro Sequence */}
      <div
        className={`logo-intro${introDone ? ' done' : ''}`}
        onClick={() => setIntroDone(true)}
        aria-hidden="true"
      >
        <div className="logo-intro-mark">
          <span className="logo-intro-ring" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sb-monogram-white.png" alt="" width={72} height={72} />
        </div>
      </div>

      <HeroStage activeScene={scene} images={images} imageFrames={imageFrames} heroMotion={motion} />

      <div className="hero-top">
        <Image className="hero-logo" src="/images/sb-monogram-white.png" alt="Shaan Belchada official monogram logo" width={50} height={50} unoptimized />
        <div className="hero-top-right">
          <Link className="btn btn-ghost hero-photos-link" href="/photos" data-cursor="VIEW">
            Photos →
          </Link>
        </div>
      </div>

      <div className="hero-body cinema-body">
        <div className="cinema-intro-tag">
          <span className="pulse-dot" aria-hidden="true" />
          <span>{text.heroEyebrow}</span>
        </div>

        <h1 className="hero-name display cinema-title">
          {text.heroFirst} <span className="row2">{text.heroLast}</span>
        </h1>

        <p className="cinema-tagline">{text.tagline}</p>

        <p className="hero-roles">
          {artist.roles.map((r, i) => (
            <span key={r}>
              {i > 0 && <em> · </em>}
              {r}
            </span>
          ))}
        </p>

        <div className="cinema-actions">
          <div className="hero-ctas">
            <a className="btn btn-red" href={links.spotify} target="_blank" rel="noopener" data-cursor="PLAY">
              ▶&nbsp; {text.heroCtaPrimary}
            </a>
            <a className="btn btn-ghost" href="#about" data-cursor="EXPLORE">
              Enter Story ↓
            </a>
            <a className="btn btn-ghost" href="#music" data-cursor="LISTEN">
              Discography
            </a>
          </div>
        </div>

        <div className="hero-stats cinema-stats">
          {stats.map((s) => (
            <div className="hstat" key={s.l}>
              <div className="hstat-n">{s.n}</div>
              <div className="hstat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="scene-dots"
        role="group"
        aria-label="Hero slide indicator"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {HERO_SCENES.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            aria-label={`Slide ${i + 1}`}
            aria-pressed={scene === i}
            className={`scene-dot${scene === i ? ' on' : ''}`}
            onClick={() => setScene(i)}
          />
        ))}
      </div>
    </header>
  );
}
