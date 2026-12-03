'use client';

import { useEffect, useRef } from 'react';
import type { ImageFrame, SiteImages } from '@/lib/cmsTypes';

export type HeroScene = {
  id: string;
  label: string;
  src: string;
  pos: string;
};

export const HERO_SCENES: HeroScene[] = [
  { id: 'main', label: 'Silhouette', src: '/images/shoot/hero-1.jpg', pos: '50% 38%' },
  { id: 'portal', label: 'Eight-String', src: '/images/shoot/hero-2.jpg', pos: '50% 42%' },
  { id: 'drums', label: 'Drums', src: '/images/shoot/hero-3.jpg', pos: '50% 36%' },
  { id: 'bass', label: 'Bass', src: '/images/shoot/hero-4.jpg', pos: '50% 40%' },
];

export default function HeroStage({
  activeScene,
  imageFrames,
}: {
  activeScene: number;
  images?: SiteImages;
  imageFrames?: Partial<Record<keyof SiteImages, ImageFrame>>;
}) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const x = ((e.clientX / window.innerWidth) - 0.5) * -16;
      const y = ((e.clientY / window.innerHeight) - 0.5) * -12;
      el.style.setProperty('--px', `${x.toFixed(1)}px`);
      el.style.setProperty('--py', `${y.toFixed(1)}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  void imageFrames;

  return (
    <div className="cinema-stage" ref={stageRef} aria-hidden="true">
      {HERO_SCENES.map((sc, i) => (
        <div key={sc.id} className={`cinema-layer${i === activeScene ? ' active' : ''}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sc.src}
            alt=""
            style={{ objectPosition: sc.pos }}
            loading="eager"
            fetchPriority={i === 0 ? 'high' : 'auto'}
            draggable={false}
          />
        </div>
      ))}
      <div className="cinema-vignette" />
    </div>
  );
}
