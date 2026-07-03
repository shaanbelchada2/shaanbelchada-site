import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { artist, site, stats, bios, releases, instruments, pillars, genreTags, pressAssets, links, contact } from '@/lib/content';
import CopyButton from '@/components/CopyButton';
import { getContent } from '@/lib/cms';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
  title: 'Electronic Press Kit',
  description:
    'Official electronic press kit for Shaan Belchada — biography, discography, approved bios, press photos, logos and contact. Bengaluru singer-songwriter, composer & multi-instrumentalist.',
  alternates: { canonical: '/press-kit' },
  openGraph: {
    type: 'profile',
    title: 'Shaan Belchada — Electronic Press Kit',
    description:
      'Biography, discography, approved bios, press photos, logos and contact for Shaan Belchada.',
    url: 'https://shaanbelchada.com/press-kit',
    siteName: 'Shaan Belchada',
    images: [{ url: `${site.shareBase}/og.jpg`, width: 1200, height: 630, alt: 'Shaan Belchada — Electronic Press Kit' }],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaan Belchada — Electronic Press Kit',
    description: 'Biography, discography, bios, photos, logos and contact.',
    images: [`${site.shareBase}/og.jpg`],
  },
};

const linkRows = [
  { p: 'Spotify', u: 'open.spotify.com/artist/7kxoDGJDPGkzY9UARliB0R', href: links.spotify },
  { p: 'Apple Music', u: 'music.apple.com/in/artist/shaan-belchada/1824775401', href: links.appleMusic },
  { p: 'YouTube', u: 'youtube.com/@ShaanBelchada', href: links.youtube },
  { p: 'Instagram', u: 'instagram.com/shaanbelchada.official', href: links.instagram },
  { p: 'Facebook', u: 'facebook.com/shaanbelchada.official', href: links.facebook },
  { p: 'Linktree', u: 'linktr.ee/ShaanBelchada', href: links.linktree },
];

export const revalidate = 3600;

export default async function PressKit() {
  const c = await getContent();
  return (
    <>
      <div className="pk-toolbar">
        <Link className="pk-brand" href="/">
          <Image src="/images/sb-monogram-white.png" alt="" width={28} height={28} />
          Shaan Belchada <b>· Press Kit</b>
        </Link>
        <div className="pk-actions">
          <Link className="pk-btn" href="/">
            ← Website
          </Link>
          <a className="pk-btn" href="/press/Shaan-Belchada-Press-Kit.pdf" download>
            Download PDF ↓
          </a>
          <PrintButton />
        </div>
      </div>

      {/* COVER */}
      <header className="pk-cover">
        <div className="pk-cover-photo">
          <Image src="/images/shaan-hero.jpg" alt="Shaan Belchada in the studio" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '60% 18%' }} />
        </div>
        <div className="pk-cover-shade" />
        <div className="pk-cover-frame" />
        <div className="pk-cover-top">
          <div className="pk-cover-label">Electronic Press Kit · {artist.pressKitYear}</div>
          <Image src="/images/sb-monogram-white.png" alt="SB monogram" width={62} height={62} />
        </div>
        <div className="pk-cover-body">
          <div className="pk-cover-eyebrow">
            {artist.city} · Age {artist.age}
          </div>
          <h1 className="pk-cover-name display">
            Shaan<span>Belchada</span>
          </h1>
          <p className="pk-cover-tag serif-i">
            Singer-songwriter, composer and multi-instrumentalist — ten years at the drums, twenty-plus instruments, and a
            sound where alternative rock meets jazz and progressive metal.
          </p>
          <p className="pk-cover-roles">
            Alternative Rock <em>/</em> Jazz <em>/</em> Progressive Metal
          </p>
          <div className="pk-cover-stats">
            {stats.map((s) => (
              <div className="pk-cstat" key={s.l}>
                <div className="pk-cstat-n">{s.n}</div>
                <div className="pk-cstat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="pk-doc">
        {/* 01 BIOGRAPHY */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">01</span>
            <span className="pk-blk-l">Biography</span>
          </div>
          <h2 className="pk-h2 display">
            Where raw emotion meets <em>musical fearlessness</em>
          </h2>
          <div className="pk-two">
            <div className="pk-text">
              <p>
                Shaan Belchada is a <span className="hl">thirteen-year-old singer-songwriter, composer and multi-instrumentalist</span> from {artist.city}. He sat down at a drum kit at the <strong>age of three</strong> and never really stood up — that first rhythmic obsession has since grown into command of <span className="hl">more than twenty instruments</span>, most of them self-taught through pure curiosity. His music lands where alternative rock&apos;s raw nerve meets the harmonic depth of jazz and the precision of progressive metal.
              </p>
              <p>
                Formally trained in <strong>Western classical piano and drums</strong>, with roots in <strong>Hindustani classical music</strong>, Shaan taught himself the rest by ear and instinct. He completed the <span className="hl">highest conservatoire performance grade with top honours</span> and is a <span className="hl">national solo-instrumentalist champion</span>.
              </p>
              <p>
                His debut album <em>Echoes of the Undiscovered Earth</em> and solo-piano EP <em>The Harrowing</em> introduced an instrumental voice already fully formed. His next record, <em>Words on a Paper</em>, is the turn inward — <strong>every lyric, melody and part written, performed and produced by Shaan alone.</strong> <span className="hl">One artist. One vision. No compromises.</span>
              </p>
              <div className="pk-quote">
                &ldquo;{c.text.quote}&rdquo;
              </div>
            </div>
            <aside className="facts">
              <div className="facts-title">Quick Reference</div>
              {[
                ['Full Name', artist.fullName],
                ['Age', `${artist.age} years old`],
                ['Based In', artist.city],
                ['Playing Since', `Age ${artist.startedAge}`],
                ['Instruments', `${artist.instrumentsCount} and counting`],
                ['Training', 'Western Classical · Hindustani Classical · Self-taught'],
                ['Role', 'Singer-Songwriter · Composer · Producer'],
                ['Label', artist.label],
                ['Accolades', 'Top conservatoire honours · National solo champion'],
                ['Releases', '1 Album · 1 EP · Next album 2026'],
              ].map(([k, v]) => (
                <div className="f-row" key={k}>
                  <span className="f-key">{k}</span>
                  <span className="f-val">{v}</span>
                </div>
              ))}
            </aside>
          </div>
        </section>

        {/* 02 BIOS */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">02</span>
            <span className="pk-blk-l">Approved Boilerplate</span>
          </div>
          <h2 className="pk-h2 display">
            Ready-to-use <em>bios</em>
          </h2>
          {[
            { label: 'Short Bio · One Line', text: c.text.bioShort },
            { label: 'Full Bio · ~100 Words', text: c.text.bioFull },
            { label: 'Caption Bio · Social / Programmes', text: c.text.bioCaption },
          ].map((b) => (
            <div className="pk-bio-card" key={b.label}>
              <div className="pk-bio-head">
                <span className="pk-bio-label">{b.label}</span>
                <CopyButton text={b.text} />
              </div>
              <p className="pk-bio-body">{b.text}</p>
            </div>
          ))}
        </section>

        {/* 03 DISCOGRAPHY */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">03</span>
            <span className="pk-blk-l">Discography</span>
          </div>
          <h2 className="pk-h2 display">
            The music <em>so far</em>
          </h2>
          {releases.map((r) => (
            <div className="pk-disc" key={r.slug}>
              <div className="pk-disc-art">
                {r.cover ? (
                  <Image src={r.slug === 'echoes-of-the-undiscovered-earth' ? c.images.coverEchoes : r.slug === 'the-harrowing' ? c.images.coverHarrowing : r.cover} alt={`${r.title} cover`} width={420} height={420} />
                ) : (
                  <div className="pk-wp-mini">
                    <div className="t">Words<br />on a Paper</div>
                    <div className="y">Coming 2026</div>
                  </div>
                )}
              </div>
              <div>
                <div className="pk-disc-meta">
                  {r.kind} · {r.date}
                  {r.trackCount ? ` · ${r.trackCount} Tracks` : ''} · {artist.label}
                </div>
                <h3 className="pk-disc-title display">{r.title}</h3>
                <p className="pk-disc-desc">{r.desc}</p>
                {r.tracks && (
                  <div className="pk-disc-tracks">
                    {r.tracks.map((t, i) => (
                      <span key={t}>
                        <b>{String(i + 1).padStart(2, '0')}</b> {t}
                        {i < r.tracks!.length - 1 ? '  ·  ' : ''}
                      </span>
                    ))}
                  </div>
                )}
                {r.spotify && (
                  <a className="pk-disc-link" href={r.spotify} target="_blank" rel="noopener">
                    ▶ Listen on Spotify
                  </a>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* 04 INSTRUMENTS */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">04</span>
            <span className="pk-blk-l">Multi-Instrumentalist</span>
          </div>
          <h2 className="pk-h2 display">
            One player, <em>twenty voices</em>
          </h2>
          <div className="inst-grid">
            {instruments.map((it) => (
              <div className={`inst-cell${it.hot ? ' hot' : ''}`} key={it.name}>
                <span className="inst-idx">{it.idx}</span>
                <div className="inst-name">{it.name}</div>
                <div className="inst-sub">{it.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 IDENTITY */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">05</span>
            <span className="pk-blk-l">Artistic Identity</span>
          </div>
          <h2 className="pk-h2 display">
            Three worlds, <em>one complete artist</em>
          </h2>
          <div className="pillars" style={{ marginBottom: 26 }}>
            {pillars.map((p) => (
              <div className="pillar" key={p.t}>
                <div className="pillar-t">{p.t}</div>
                <div className="pillar-s">{p.s}</div>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
          <div className="gtags">
            {genreTags.map((g) => (
              <span className={`gtag${g.hot ? ' hot' : ''}`} key={g.t}>
                {g.t}
              </span>
            ))}
          </div>
        </section>

        {/* 06 PRESS ASSETS */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">06</span>
            <span className="pk-blk-l">Approved Press Assets</span>
          </div>
          <h2 className="pk-h2 display">
            Photos, logos &amp; <em>artwork</em>
          </h2>
          <div className="pk-assets">
            <a className="pk-asset" href={c.images.pressPhoto} download>
              <div className="pk-asset-img">
                <Image src={c.images.pressPhoto} alt="Studio press photo" width={300} height={300} style={{ objectPosition: '50% 12%' }} />
              </div>
              <div className="pk-asset-cap">
                <div className="pk-asset-name">
                  Studio Press Photo <span>↓</span>
                </div>
                <div className="pk-asset-spec">941 × 1672 · PNG</div>
              </div>
            </a>
            <a className="pk-asset" href={pressAssets[1].file} download>
              <div className="pk-asset-img">
                <Image className="fit" src="/images/sb-monogram-white.png" alt="SB monogram white" width={200} height={200} />
              </div>
              <div className="pk-asset-cap">
                <div className="pk-asset-name">
                  Monogram — White <span>↓</span>
                </div>
                <div className="pk-asset-spec">500 × 500 · PNG</div>
              </div>
            </a>
            <a className="pk-asset" href={pressAssets[2].file} download>
              <div className="pk-asset-img on-light">
                <Image className="fit" src="/images/sb-monogram-black.png" alt="SB monogram black" width={200} height={200} />
              </div>
              <div className="pk-asset-cap">
                <div className="pk-asset-name">
                  Monogram — Black <span>↓</span>
                </div>
                <div className="pk-asset-spec">500 × 500 · PNG</div>
              </div>
            </a>
            <a className="pk-asset" href={pressAssets[3].file} download>
              <div className="pk-asset-img">
                <Image src={c.images.coverEchoes} alt="Echoes album art" width={300} height={300} />
              </div>
              <div className="pk-asset-cap">
                <div className="pk-asset-name">
                  Echoes — Album Art <span>↓</span>
                </div>
                <div className="pk-asset-spec">470 × 470 · PNG</div>
              </div>
            </a>
            <a className="pk-asset" href={pressAssets[4].file} download>
              <div className="pk-asset-img">
                <Image src={c.images.coverHarrowing} alt="The Harrowing EP art" width={300} height={300} />
              </div>
              <div className="pk-asset-cap">
                <div className="pk-asset-name">
                  The Harrowing — EP Art <span>↓</span>
                </div>
                <div className="pk-asset-spec">470 × 470 · PNG</div>
              </div>
            </a>
            <a className="pk-asset" href={pressAssets[5].file} download>
              <div className="pk-asset-img" style={{ flexDirection: 'column', gap: 10 }}>
                <div className="display" style={{ fontSize: 30, color: 'var(--red-hot)' }}>PDF</div>
                <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ash)', textAlign: 'center', padding: '0 20px' }}>
                  Full press kit document
                </div>
              </div>
              <div className="pk-asset-cap">
                <div className="pk-asset-name">
                  Full Press Kit <span>↓</span>
                </div>
                <div className="pk-asset-spec">PDF · print-ready</div>
              </div>
            </a>
          </div>
          <div className="pk-usage">
            <b>Usage Guidelines</b>Credit photos to &ldquo;Courtesy of Sansona Music&rdquo;. Always spell the artist name{' '}
            <strong style={{ color: 'var(--cream)' }}>Shaan Belchada</strong>. Logos and artwork must not be stretched,
            recoloured, cropped or placed over busy imagery. For anything beyond editorial use, clear it with management first.
          </div>
        </section>

        {/* 07 LINKS */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">07</span>
            <span className="pk-blk-l">Streaming &amp; Social</span>
          </div>
          <h2 className="pk-h2 display">
            Where to find <em>everything</em>
          </h2>
          <div className="pk-links">
            {linkRows.map((r) => (
              <div className="pk-lt-row" key={r.p}>
                <span className="pk-lt-p">{r.p}</span>
                <span className="pk-lt-u">
                  <a href={r.href} target="_blank" rel="noopener">
                    {r.u}
                  </a>
                </span>
                <span className="pk-lt-g">
                  <a href={r.href} target="_blank" rel="noopener">
                    Open →
                  </a>
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 08 CONTACT */}
        <section className="pk-blk">
          <div className="pk-blk-head">
            <span className="pk-blk-n">08</span>
            <span className="pk-blk-l">Contact</span>
          </div>
          <div className="pk-contact">
            <div>
              <h2 className="pk-contact-h display">
                Bookings, collaborations &amp; <em>press enquiries</em>
              </h2>
              <p style={{ fontSize: 13, color: 'var(--ash)', marginTop: 14 }}>
                Based in {artist.city} · Available for global projects
              </p>
            </div>
            <div>
              <div className="mgr-l">{contact.managerRole}</div>
              <div className="mgr-n">{c.contact.managerName}</div>
              <div className="mgr-row">
                <span className="mgr-k">Phone / WhatsApp</span>
                <span className="mgr-v">
                  <a href={`tel:${c.contact.phone.replace(/[^+\d]/g, "")}`}>{c.contact.phone}</a>
                </span>
              </div>
              <div className="mgr-row">
                <span className="mgr-k">Email</span>
                <span className="mgr-v">
                  <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
                </span>
              </div>
              <div className="mgr-scope">{contact.scope}</div>
            </div>
          </div>
        </section>

        <div className="pk-footer">
          <div className="pk-footer-brand">
            <Image src="/images/sb-monogram-white.png" alt="" width={26} height={26} />
            Shaan Belchada
          </div>
          <div>Electronic Press Kit · {artist.pressKitYear} · {artist.label}</div>
        </div>
      </div>
    </>
  );
}
