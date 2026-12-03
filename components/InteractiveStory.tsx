'use client';

import { useState } from 'react';
import { artist, instruments, pillars } from '@/lib/content';
import type { SiteText } from '@/lib/cmsTypes';

const CHAPTERS = [
  {
    id: 'origin',
    num: '01',
    label: 'Age 3 · The Kit',
    title: 'It started behind the drums.',
    photo: '/images/shoot/drums-fire.jpg',
    copy: 'Shaan Belchada sat down at a drum kit at the age of three — and never really stood up. That first rhythmic obsession became the engine behind everything he writes today.',
  },
  {
    id: 'craft',
    num: '02',
    label: '20+ Instruments',
    title: 'Every part, played by one artist.',
    photo: '/images/shoot/guitar-shred.jpg',
    copy: 'Trained in Western classical piano and drums with roots in Hindustani classical music, he taught himself eight-string guitar, five-string bass, violin, synths, and 15+ more instruments by ear.',
  },
  {
    id: 'sound',
    num: '03',
    label: 'The Sound',
    title: 'Alternative rock × Jazz × Prog metal.',
    photo: '/images/shoot/hero-2.jpg',
    copy: 'His debut album Echoes of the Undiscovered Earth and solo-piano EP The Harrowing introduced an instrumental voice already fully formed: cinematic, atmospheric, and harmonically fearless.',
  },
  {
    id: 'ifp',
    num: '04',
    label: 'IFP Award · "Monster Inside"',
    title: 'Honoured at Asia’s largest creative festival.',
    photo: '/images/gallery/mv-eight-string-portal.jpg',
    copy: 'Shaan won an IFP (India Film Project) award for composing the original song "Monster Inside" — standing out at Asia’s largest creativity and culture festival, renowned for its high-intensity 50-Hour Music Challenge.',
  },
  {
    id: 'next',
    num: '05',
    label: 'Words on a Paper',
    title: 'The turn inward — arriving 2026.',
    photo: '/images/shoot/hero-1.jpg',
    copy: 'Every lyric, melody, riff, beat, and vocal written, performed, and produced by Shaan alone. A complete singer-songwriter statement at fourteen.',
  },
];

const INSTRUMENT_PHOTOS = [
  '/images/gallery/mv-drums-mono.jpg',          // Drums
  '/images/gallery/mv-piano-keys.jpg',          // Piano & Keys
  '/images/gallery/mv-eight-string-halo.jpg',   // Eight-String Guitar
  '/images/gallery/mv-bass-silhouette.jpg',     // Bass
  '/images/gallery/mr-violin-03.jpg',           // Violin & Strings
  '/images/gallery/mr-vocals-03.jpg',           // Vocals
  '/images/gallery/mv-piano-keys.jpg',          // Synthesizers
  '/images/gallery/mv-eight-string-portal.jpg', // & 14 more
];

export default function InteractiveStory({ text }: { text: SiteText }) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [activeDiscipline, setActiveDiscipline] = useState(2);
  const ch = CHAPTERS[chapterIdx];
  const inst = instruments[activeDiscipline] ?? instruments[0];
  const instPhoto = INSTRUMENT_PHOTOS[activeDiscipline] ?? INSTRUMENT_PHOTOS[0];
  const custom = [text.about1, text.about2, text.about3].some((t) => t.trim() !== '');

  return (
    <>
      <section id="about" className="story-stage-sec">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter-n">01</span>
            <span className="chapter-l">What I Do</span>
          </div>

          <h2 className="h2 display" data-scrub="up">
            {text.aboutHeading && text.aboutHeading !== 'One kid. Twenty instruments. Zero compromises.' ? (
              text.aboutHeading
            ) : (
              <>
                Where raw emotion meets <em>musical fearlessness</em>
              </>
            )}
          </h2>

          <div className="chapter-tabs" role="tablist" aria-label="Artist chapters">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={chapterIdx === i}
                className={`ch-tab${chapterIdx === i ? ' on' : ''}`}
                onClick={() => setChapterIdx(i)}
              >
                <span>{c.num}</span> {c.label}
              </button>
            ))}
          </div>

          <div className="story-interactive-grid">
            <div className="story-visual-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ch.photo} alt={ch.title} />
              <div className="story-visual-cap">
                <span className="sv-num">{ch.num}</span>
                <h3 className="display sv-title">{ch.title}</h3>
                <p>{ch.copy}</p>
              </div>
            </div>

            <div className="story-right">
              <div className="story-text">
                {custom ? (
                  [text.about1, text.about2, text.about3].filter(Boolean).map((t, i) => <p key={i}>{t}</p>)
                ) : (
                  <>
                    <p>
                      Shaan Belchada sat down at a drum kit at the <strong>age of three</strong> — and never really stood up.
                      That first rhythmic obsession has grown into command of <span className="hl">more than twenty instruments</span>,
                      most of them self-taught through pure curiosity.
                    </p>
                    <p>
                      Trained in <strong>Western classical piano and drums</strong>, with roots in{' '}
                      <strong>Hindustani classical music</strong>, he is both a{' '}
                      <span className="hl">national solo-instrumentalist champion</span> and an{' '}
                      <span className="hl">award-winning composer</span> — honoured at{' '}
                      <strong>IFP (India Film Project)</strong>, Asia&apos;s largest creativity and culture festival, for
                      composing his original song <em>&ldquo;Monster Inside&rdquo;</em> while writing, performing, and
                      producing every part of his records himself.
                    </p>
                  </>
                )}
                <div className="pull">&ldquo;{text.quote}&rdquo;</div>
              </div>

              <aside className="facts" data-scrub="pop">
                <div className="facts-title">Quick Reference</div>
                {[
                  ['Full Name', artist.fullName],
                  ['Age', String(artist.age)],
                  ['Based In', artist.city],
                  ['Playing Since', `Age ${artist.startedAge}`],
                  ['Instruments', `${artist.instrumentsCount} and counting`],
                  ['Recognition', 'National Solo Champion · Award-Winning Composer'],
                  ['IFP Award', 'Winner for Original Song "Monster Inside" (India Film Project)'],
                ].map(([k, v]) => (
                  <div className="f-row" key={k}>
                    <span className="f-key">{k}</span>
                    <span className="f-val">{v}</span>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section id="instruments" className="inst-band">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter-n">02</span>
            <span className="chapter-l">How I Do It</span>
          </div>

          <div className="how-head">
            <h2 className="h2 display" data-scrub="up">{text.instrumentsHeading}</h2>
            <p className="how-intro">{text.instrumentsIntro}</p>
          </div>

          <div className="how-stage">
            <div className="how-pills">
              {instruments.map((it, i) => (
                <button
                  key={it.name}
                  type="button"
                  className={`how-pill${activeDiscipline === i ? ' on' : ''}`}
                  onClick={() => setActiveDiscipline(i)}
                >
                  <span className="hp-idx">{it.idx}</span>
                  <span className="hp-name">{it.name}</span>
                  <span className="hp-sub">{it.sub}</span>
                </button>
              ))}
            </div>

            <div className="how-spotlight">
              <div className="hs-feature">
                <div className="hs-photo-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={instPhoto} alt={inst.name} />
                </div>
                <div className="hs-copy-wrap">
                  <div className="hs-kicker">{inst.idx} · {inst.sub}</div>
                  <h3 className="display hs-title">{inst.name}</h3>
                  <p className="hs-tip">{inst.tip}</p>
                </div>
              </div>

              <div className="pillars-mini" id="identity">
                {pillars.map((p) => (
                  <div className="pm-card" key={p.t}>
                    <div className="pm-top">
                      <span>{p.n}</span>
                      <b>{p.t}</b>
                    </div>
                    <i>{p.s}</i>
                    <p>{p.p}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
