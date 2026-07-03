'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Cinematic hero background.
 * Four woven scenes cross-fade with a slow Ken-Burns push, so the subject
 * (face + instrument) is always in frame — the three performance photos
 * (vocals / keys / drums) "weave" into each other and into the full triptych.
 *
 * A scene rail (bottom-right) lets the viewer hover/focus a chip to jump to
 * that scene and reveal an explanatory caption; auto-cycle pauses on hover and
 * resumes on leave. Respects prefers-reduced-motion (static, no auto-cycle).
 * A subtle cursor parallax keeps it feeling alive without losing the subject.
 */

type Scene = {
  key: string;
  img: string;
  pos: string; // object-position focal point
  emoji: string;
  label: string;
  cap: string;
};

const SCENES: Scene[] = [
  { key: 'full', img: '/images/shaan-hero.jpg', pos: '68% 18%', emoji: '✦', label: 'The Complete Artist', cap: 'Writer · Composer · Producer · Performer' },
  { key: 'vocals', img: '/images/hero-vocals.jpg', pos: '58% 30%', emoji: '🎤', label: 'Vocals', cap: 'Lead & harmony — every word his own' },
  { key: 'keys', img: '/images/hero-keys.jpg', pos: '46% 44%', emoji: '🎹', label: 'Piano & Keys', cap: 'Trinity Grade 8 · Distinction' },
  { key: 'drums', img: '/images/hero-drums.jpg', pos: '50% 28%', emoji: '🥁', label: 'Drums', cap: 'Where it began — since age 3' },
];

// Chips shown on the rail (the three instrument scenes).
const RAIL = [1, 2, 3];
const INTERVAL = 4500;

export default function HeroStage() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const visible = hovered ?? active;

  // reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  // auto-cycle (paused while hovering or reduced-motion)
  useEffect(() => {
    if (reduced || hovered !== null) return;
    const id = setInterval(() => setActive((a) => (a + 1) % SCENES.length), INTERVAL);
    return () => clearInterval(id);
  }, [reduced, hovered]);

  // cursor parallax
  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--px', `${(-x * 18).toFixed(1)}px`);
    el.style.setProperty('--py', `${(-y * 12).toFixed(1)}px`);
  }
  function onLeave() {
    const el = stageRef.current;
    if (el) {
      el.style.setProperty('--px', '0px');
      el.style.setProperty('--py', '0px');
    }
  }

  const cur = SCENES[visible];

  return (
    <div className="hero-stage" ref={stageRef} onMouseMove={onMove} onMouseLeave={onLeave} aria-hidden="true">
      <div className="hero-parallax">
        {SCENES.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.key}
            src={s.img}
            alt=""
            className={`hero-layer${i === visible ? ' on' : ''}${reduced ? ' still' : ''}`}
            style={{ objectPosition: s.pos }}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            draggable={false}
          />
        ))}
      </div>

      {/* Scene rail — hover/focus to explain */}
      <div className="hero-rail">
        <div className="hero-caption" key={cur.key}>
          <span className="hero-caption-emoji">{cur.emoji}</span>
          <span>
            <b>{cur.label}</b>
            <i>{cur.cap}</i>
          </span>
        </div>
        <div className="hero-chips">
          {RAIL.map((i) => (
            <button
              key={SCENES[i].key}
              className={`hero-chip${visible === i ? ' on' : ''}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              aria-label={`${SCENES[i].label} — ${SCENES[i].cap}`}
              type="button"
            >
              <span className="hero-chip-emoji">{SCENES[i].emoji}</span>
              <span className="hero-chip-label">{SCENES[i].label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
