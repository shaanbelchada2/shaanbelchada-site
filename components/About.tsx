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
          {text.aboutHeading && text.aboutHeading !== 'One kid. Twenty instruments. Zero compromises.' ? (
            text.aboutHeading
          ) : (
            <>
              Where raw emotion meets <em>musical fearlessness</em>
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
              Shaan Belchada sat down at a drum kit at the <strong>age of three</strong> — and never really stood up.
              That first rhythmic obsession has grown into command of <span className="hl">more than twenty instruments</span>,
              most of them self-taught through pure curiosity, and a sound that lands where alternative rock&apos;s raw nerve
              meets the harmonic depth of jazz and the precision of progressive metal.
            </p>
            <p>
              Formally trained in <strong>Western classical piano and drums</strong>, with roots in{' '}
              <strong>Hindustani classical music</strong>, Shaan taught himself the rest by ear and instinct. He is both a{' '}
              <span className="hl">national solo-instrumentalist champion</span> and an{' '}
              <span className="hl">award-winning composer</span> — honoured at <strong>IFP (India Film Project)</strong>,
              Asia&apos;s largest creativity and culture festival, for his original song <em>&ldquo;Monster Inside.&rdquo;</em>
            </p>
            <p>
              His debut album <em>Echoes of the Undiscovered Earth</em> and solo-piano EP <em>The Harrowing</em> introduced
              an instrumental voice already fully formed: cinematic, atmospheric and harmonically adventurous. His next
              record, <em>Words on a Paper</em>, is the turn inward —{' '}
              <strong>every lyric, melody and part written, performed and produced by Shaan alone.</strong>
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
              ['Training', 'Western Classical (Piano & Drums) · Hindustani Classical · Self-taught'],
              ['Role', 'Singer-Songwriter · Award-Winning Composer · Producer'],
              ['Accolades', 'National Solo Champion · IFP Winner ("Monster Inside")'],
              ['Releases', '1 Album · 1 EP · Next album 2026'],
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
