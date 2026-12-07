'use client';

import { useState } from 'react';
import { artist, awardTrack, instruments, pillars } from '@/lib/content';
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
    label: 'Signature Metal Sound',
    title: 'Heavy 8-string riffs, jazz piano & smooth vocals.',
    photo: '/images/shoot/hero-2.jpg',
    copy: 'Staying unapologetically heavy while bringing smooth, emotive vocals and jazz-inflected piano passages into eight-string metal arrangements — redefining the heavy sound pouring out of India.',
  },
  {
    id: 'ifp',
    num: '04',
    label: 'IFP Winner · Track of the Year',
    title: '“Monster Inside” — IFP Track of the Year (Rock).',
    photo: '/images/gallery/mv-eight-string-portal.jpg',
    copy: 'Shaan won Track of the Year in the Rock category at the IFP (India Film Project) festival for his original song “Monster Inside” — standing out at Asia’s largest creativity and culture festival.',
    listenHref: awardTrack.spotifyUrl,
  },
  {
    id: 'next',
    num: '05',
    label: 'Vocal Debut · Jan 2027',
    title: 'Words on a Paper — Singer-Songwriter Debut (Jan 2027).',
    photo: '/images/shoot/hero-1.jpg',
    copy: 'Releasing in January 2027 under Merchant Records, Words on a Paper marks Shaan’s official singing debut and first album as a singer-songwriter after two instrumental releases — a deeply creative concept album pairing smooth lead vocals and original lyrics with jazz piano voicings and heavy eight-string guitar arrangements.',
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
            {text.aboutHeading &&
            text.aboutHeading !== 'One kid. Twenty instruments. Zero compromises.' &&
            text.aboutHeading !== 'One artist. Twenty instruments. Zero compromises.' ? (
              text.aboutHeading
            ) : (
              <>
                Redefining <em>alternative metal</em> out of India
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
              <img src={ch.photo} alt={`Shaan Belchada — ${ch.label}: ${ch.title}`} />
              <div className="story-visual-cap">
                <span className="sv-num">{ch.num}</span>
                <h3 className="display sv-title">{ch.title}</h3>
                <p>{ch.copy}</p>
                {'listenHref' in ch && ch.listenHref && (
                  <a
                    className="story-listen-chip"
                    href="#monster-inside"
                    data-cursor="PLAY"
                  >
                    ▶ Listen to “Monster Inside” ↓
                  </a>
                )}
              </div>
            </div>

            <div className="story-right">
              <div className="story-text">
                {custom ? (
                  [text.about1, text.about2, text.about3].filter(Boolean).map((t, i) => <p key={i}>{t}</p>)
                ) : (
                  <>
                    <p>
                      Shaan Belchada is <span className="hl">redefining the alternative metal scene pouring out of India</span>.
                      Having started music behind a drum kit at the <strong>age of three</strong>, now at{' '}
                      <strong>14 years old</strong> he commands <strong>more than twenty instruments</strong> — his
                      arrangements staying unapologetically heavy with <strong>crushing eight-string guitar work</strong>{' '}
                      while weaving in <span className="hl">smooth, soaring vocals</span> and{' '}
                      <strong>jazz-inflected piano passages</strong> rarely heard in modern metal.
                    </p>
                    <p>
                      Trained in <strong>Western classical piano and drums</strong> with roots in{' '}
                      <strong>Hindustani classical music</strong>, he is both a{' '}
                      <span className="hl">national solo-instrumentalist champion</span> and winner of{' '}
                      <span className="hl">Track of the Year (Rock) at the IFP Festival</span> for{' '}
                      <a href="#monster-inside" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>
                        <em>&ldquo;Monster Inside.&rdquo;</em>
                      </a>{' '}
                      Watch out for his upcoming{' '}
                      <strong>concept album <em>Words on a Paper</em></strong>, releasing in{' '}
                      <strong>January 2027 under Merchant Records</strong> — marking his singing debut as a singer-songwriter,
                      written, performed, and produced entirely solo.
                    </p>
                  </>
                )}
                <div className="pull">&ldquo;{text.quote}&rdquo;</div>
              </div>
            </div>
          </div>

          <aside className="facts facts-bento" data-scrub="up">
            <div className="facts-head">
              <span className="facts-title" style={{ marginBottom: 0 }}>Quick Reference</span>
              <span className="facts-sub">Artist Snapshot &amp; Milestones</span>
            </div>
            <div className="facts-grid">
              {[
                ['Artist', artist.fullName],
                ['Age & Journey', `${artist.age} years old · Started music at age ${artist.startedAge}`],
                ['Based In', artist.city],
                ['Signature Sound', 'Heavy 8-String Metal · Smooth Vocals · Jazz Piano'],
                ['Instruments', `${artist.instrumentsCount} (written, played & produced solo)`],
                ['Recognition', 'National Solo Champion · Award-Winning Composer'],
                ['IFP Festival Award', 'Track of the Year (Rock) — "Monster Inside"'],
                ['Label', 'Merchant Records (Upcoming Release)'],
                ['Watch Out For', 'Words on a Paper — Vocal Debut Concept Album (Jan 2027)'],
              ].map(([k, v]) => (
                <div className="f-cell" key={k}>
                  <span className="f-key">{k}</span>
                  <span className="f-val">{v}</span>
                </div>
              ))}
            </div>
          </aside>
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
                  <img src={instPhoto} alt={`Shaan Belchada playing ${inst.name} — ${inst.sub}`} />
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
