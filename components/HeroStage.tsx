'use client';

import { type CSSProperties, useEffect, useRef } from 'react';
import { DEFAULT_HERO_MOTION, type HeroMotion, type ImageFrame, type SiteImages } from '@/lib/cmsTypes';

export type HeroScene = {
  id: string;
  slotKey: keyof SiteImages;
  label: string;
  src: string;
  defaultPosY: number;
};

export const HERO_SCENES: HeroScene[] = [
  { id: 'main', slotKey: 'heroSlide1', label: 'Silhouette', src: '/images/shoot/hero-1.jpg', defaultPosY: 38 },
  { id: 'portal', slotKey: 'heroSlide2', label: 'Eight-String', src: '/images/shoot/hero-2.jpg', defaultPosY: 42 },
  { id: 'drums', slotKey: 'heroSlide3', label: 'Drums', src: '/images/shoot/hero-3.jpg', defaultPosY: 36 },
  { id: 'bass', slotKey: 'heroSlide4', label: 'Bass', src: '/images/shoot/hero-4.jpg', defaultPosY: 40 },
];

export default function HeroStage({
  activeScene,
  images,
  imageFrames,
  heroMotion,
}: {
  activeScene: number;
  images?: SiteImages;
  imageFrames?: Partial<Record<keyof SiteImages, ImageFrame>>;
  heroMotion?: HeroMotion;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const motion = heroMotion ?? DEFAULT_HERO_MOTION;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const x = (e.clientX / window.innerWidth - 0.5) * -16;
      const y = (e.clientY / window.innerHeight - 0.5) * -12;
      el.style.setProperty('--px', `${x.toFixed(1)}px`);
      el.style.setProperty('--py', `${y.toFixed(1)}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const needsPanOverscan = motion.style === 'ken-burns' || motion.style === 'pan-drift';
  const baseScale = needsPanOverscan ? +(1 + motion.panAmount / 480).toFixed(3) : 1;
  const peakScale = +(baseScale + motion.zoomAmount / 100).toFixed(3);

  const stageStyle = {
    '--kb-base': baseScale,
    '--kb-peak': peakScale,
    '--kb-x': `${motion.panAmount}px`,
    '--kb-y': `${Math.round(motion.panAmount * 0.65)}px`,
    '--kb-dur': `${motion.cycleSec}s`,
  } as CSSProperties;

  return (
    <div
      className="cinema-stage"
      ref={stageRef}
      data-hero-motion={motion.style}
      style={stageStyle}
      aria-hidden="true"
    >
      {HERO_SCENES.map((sc, i) => {
        const customSrc = images?.[sc.slotKey];
        const imgSrc = customSrc && customSrc.trim() !== '' ? customSrc : sc.src;
        const fr = imageFrames?.[sc.slotKey];
        const posX = fr ? fr.posX : 50;
        const posY = fr ? fr.posY : sc.defaultPosY;
        const fit = fr ? fr.fit : 'cover';
        const zoom = fr ? fr.zoom : 1;

        return (
          <div key={sc.id} className={`cinema-layer${i === activeScene ? ' active' : ''}`}>
            <div className="cinema-motion-frame" data-dir={i % 2 === 0 ? 'in' : 'out'}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt=""
                style={{
                  objectPosition: `${posX}% ${posY}%`,
                  objectFit: fit,
                  transform: zoom !== 1 ? `scale(${zoom})` : undefined,
                }}
                loading="eager"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                draggable={false}
              />
            </div>
          </div>
        );
      })}
      <div className="cinema-vignette" />
    </div>
  );
}
