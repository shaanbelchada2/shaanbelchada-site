import { artist } from '@/lib/content';
import type { SiteText } from '@/lib/cms';

export default function About({ text }: { text: SiteText }) {
  const custom = [text.about1, text.about2, text.about3].some((t) => t.trim() !== '');
  return (
    <section id="about">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">01</span>
          <span className="chapter-l">About</span>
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

        <div className="story-grid">
          <div className="story-text">
            {custom ? (
              <>
                {[text.about1, text.about2, text.about3].filter(Boolean).map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </>
            ) : (
              <>
            <p>
              Shaan Belchada is <span className="hl">redefining the alternative metal scene pouring out of India</span>.
              Having started music at the <strong>age of three</strong>, now at <strong>14 years old</strong> he commands{' '}
              <strong>more than twenty instruments</strong> — staying unapologetically heavy with{' '}
              <strong>eight-string guitar arrangements</strong> while introducing{' '}
              <span className="hl">smooth, expressive vocals</span> and <strong>jazz elements through his piano playing</strong>.
            </p>
            <p>
              Formally trained in <strong>Western classical piano and drums</strong>, with roots in{' '}
              <strong>Hindustani classical music</strong>, Shaan taught himself the rest by ear and instinct. He is both a{' '}
              <span className="hl">national solo-instrumentalist champion</span> and an{' '}
              <span className="hl">award-winning composer</span> — honoured at <strong>IFP (India Film Project)</strong>,
              Asia&apos;s largest creativity and culture festival, for his original song <em>&ldquo;Monster Inside.&rdquo;</em>
            </p>
            <p>
              Following his instrumental debut <em>Echoes of the Undiscovered Earth</em> and solo-piano EP <em>The Harrowing</em>,
              Shaan is <strong>an artist to watch closely</strong> ahead of his upcoming concept album{' '}
              <em>Words on a Paper</em>, releasing in <strong>January 2027 under Merchant Records</strong> —{' '}
              <strong>written, performed and produced by him alone.</strong>
            </p>
              </>
            )}
            <div className="pull">&ldquo;{text.quote}&rdquo;</div>
          </div>

          <aside className="facts" data-scrub="pop">
            <div className="facts-title">Quick Reference</div>
            {[
              ['Artist', artist.fullName],
              ['Age & Journey', `${artist.age} years old · Started music at age ${artist.startedAge}`],
              ['Based In', artist.city],
              ['Signature Sound', 'Heavy 8-String Metal · Smooth Vocals · Jazz Piano'],
              ['Instruments', `${artist.instrumentsCount} and counting`],
              ['Training', 'Western Classical (Piano & Drums) · Hindustani Classical · Self-taught'],
              ['Role', 'Singer-Songwriter · Award-Winning Composer · Producer'],
              ['Accolades', 'National Solo Champion · IFP Winner ("Monster Inside")'],
              ['Label', 'Merchant Records (Upcoming Release)'],
              ['Upcoming', 'Words on a Paper — Concept Album (January 2027)'],
            ].map(([k, v]) => (
              <div className="f-row" key={k}>
                <span className="f-key">{k}</span>
                <span className="f-val">{v}</span>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
