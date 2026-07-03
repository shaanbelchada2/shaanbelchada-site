'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Living-triptych hero.
 * All three performance scenes (vocals / keys / drums) are on screen at once
 * as vertical panels — Shaan's face is ALWAYS visible in each. The active
 * panel breathes wider (weave), runs a slow Ken-Burns push, and carries an
 * emoji caption. Hovering a panel focuses it and pauses the cycle; leaving
 * resumes. Falls back to a stacked column on small screens and a static
 * triptych under prefers-reduced-motion.
 */

type Panel = {
  key: string;
  img: string;
  pos: string; // resting focal point — faces live in the top third of each crop
  posOn: string; // focal point while expanded — pans the face clear of the headline
  emoji: string;
  label: string;
  cap: string;
};

const basePanels = (imgs: { heroVocals: string; heroKeys: string; heroDrums: string }): Panel[] => [
  { key: 'vocals', img: imgs.heroVocals, pos: '50% 12%', posOn: '12% 8%', emoji: '🎤', label: 'Vocals', cap: 'Every word his own' },
  { key: 'keys', img: imgs.heroKeys, pos: '42% 18%', posOn: '46% 14%', emoji: '🎹', label: 'Piano & Keys', cap: 'Conservatoire-trained, top honours' },
  { key: 'drums', img: imgs.heroDrums, pos: '52% 14%', posOn: '60% 10%', emoji: '🥁', label: 'Drums', cap: 'Where it began — age 3' },
];

const INTERVAL = 3800;

export default function HeroStage({ images }: { images: { heroVocals: string; heroKeys: string; heroDrums: string } }) {
  const PANELS = basePanels(images);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const focus = hovered ?? active;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    if (reduced || hovered !== null) return;
    const id = setInterval(() => setActive((a) => (a + 1) % PANELS.length), INTERVAL);
    return () => clearInterval(id);
  }, [reduced, hovered]);

  // gentle parallax of the whole stage toward the cursor
  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced) return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', `${(-((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(1)}px`);
    el.style.setProperty('--py', `${(-((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(1)}px`);
  }
  function onLeaveStage() {
    stageRef.current?.style.setProperty('--px', '0px');
    stageRef.current?.style.setProperty('--py', '0px');
  }

  return (
    <div className="hero-stage" ref={stageRef} onMouseMove={onMove} onMouseLeave={onLeaveStage} aria-hidden="true">
      <div className="hero-weave">
        {PANELS.map((p, i) => (
          <div
            key={p.key}
            className={`hpanel${i === focus ? ' on' : ''}${reduced ? ' still' : ''}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.img}
              alt=""
              style={{ objectPosition: i === focus ? p.posOn : p.pos }}
              loading="eager"
              fetchPriority="high"
              draggable={false}
            />
            <div className="hpanel-tint" />
            <div className="hpanel-cap">
              <span className="hpanel-emoji">{p.emoji}</span>
              <span className="hpanel-txt">
                <b>{p.label}</b>
                <i>{p.cap}</i>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
