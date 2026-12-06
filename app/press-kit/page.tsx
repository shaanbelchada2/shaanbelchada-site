import type { Metadata } from 'next';
import Link from 'next/link';
import { artist, awardTrack, site, stats, instruments, pillars, genreTags, contact } from '@/lib/content';
import CopyButton from '@/components/CopyButton';
import PressAssetsGrid from '@/components/PressAssetsGrid';
import { getContent, getThemeStyle } from '@/lib/cms';
import PrintButton from '@/components/PrintButton';
import ClientFX from '@/components/ClientFX';

export async function generateMetadata(): Promise<Metadata> {
  const isDev = process.env['APP_ENV'] === 'development';
  const baseHost = isDev ? 'https://dev.shaanbelchada.com' : 'https://www.shaanbelchada.com';
  const content = await getContent();
  const slide1 = content.images.heroSlide1 || '/images/shoot/hero-1.jpg';
  const ogImageUrl =
    slide1 === '/images/shoot/hero-1.jpg'
      ? `${baseHost}/og-hero.jpg?v=2`
      : slide1.startsWith('http')
        ? slide1
        : `${baseHost}${slide1}`;

  return {
    title: 'Electronic Press Kit',
    description:
      'Official electronic press kit for Shaan Belchada — biography, discography, approved bios, press photos, logos and contact. Bengaluru singer-songwriter, composer & multi-instrumentalist.',
    alternates: { canonical: '/press-kit' },
    openGraph: {
      type: 'website',
      title: 'Shaan Belchada — Electronic Press Kit',
      description: 'Biography, discography, approved bios, press photos, logos and contact for Shaan Belchada.',
      url: `${baseHost}/press-kit`,
      siteName: 'Shaan Belchada',
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          type: 'image/jpeg',
          width: 1200,
          height: 630,
          alt: 'Shaan Belchada — Electronic Press Kit',
        },
      ],
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Shaan Belchada — Electronic Press Kit',
      description: 'Biography, discography, approved bios, press photos, logos and contact for Shaan Belchada.',
      images: [ogImageUrl],
    },
  };
}

const stripScheme = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');

export const revalidate = 3600;

export default async function PressKit() {
  const c = await getContent();
  const { theme } = c;
  const themeVars = getThemeStyle(theme);

  const linkRows = [
    { p: 'Official Website', href: site.url },
    { p: 'Spotify', href: c.links.spotify },
    { p: 'Apple Music', href: c.links.appleMusic },
    { p: 'YouTube', href: c.links.youtube },
    { p: 'Instagram', href: c.links.instagram },
    { p: 'Facebook', href: c.links.facebook },
    { p: 'Linktree', href: c.links.linktree },
  ].map((r) => ({ ...r, u: stripScheme(r.href) }));

  return (
    <div className="site-theme-root epk-modern" data-preset={theme.preset} data-radius={theme.radius} style={themeVars}>
      <div className="pk-toolbar">
        <Link className="pk-brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sb-monogram-white.png" alt="" width={26} height={26} />
          <span>
            Shaan Belchada <b className="pk-hide-sm">· Press Kit</b>
          </span>
        </Link>
        <div className="pk-actions">
          <Link className="pk-btn" href="/">
            ← Site
          </Link>
          <Link className="pk-btn pk-hide-sm" href="/photos">
            Photos
          </Link>
          <PrintButton />
          <a className="pk-btn red" href="/press/Shaan-Belchada-Press-Kit.pdf" download>
            Download PDF ↓
          </a>
        </div>
      </div>

      {/* COVER */}
      <header className="pk-cover">
        <div className="pk-cover-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/shoot/hero-1.jpg"
            alt="Shaan Belchada"
            loading="eager"
            decoding="sync"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 34%' }}
          />
        </div>
        <div className="pk-cover-shade" />
        <div className="pk-cover-top">
          <div className="pk-cover-label">Electronic Press Kit · {artist.pressKitYear}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sb-monogram-white.png" alt="SB monogram" width={52} height={52} loading="eager" />
        </div>
        <div className="pk-cover-body">
          <div className="pk-cover-eyebrow">
            {artist.city} · Redefining Alternative Metal
          </div>
          <h1 className="hero-name display pk-hero-title">
            Shaan <span className="row2">Belchada</span>
          </h1>
          <p className="pk-cover-tag">
            Singer-songwriter, IFP award-winning composer, producer and multi-instrumentalist redefining the alternative
            metal scene pouring out of India — pairing smooth vocals and jazz-inflected piano with heavy eight-string
            guitar arrangements ahead of his upcoming concept album <em>Words on a Paper</em>, releasing in{' '}
            <strong>January 2027 under Merchant Records</strong>.
          </p>
          <p className="pk-cover-roles">
            Alternative Metal <em>·</em> Jazz Piano Elements <em>·</em> 8-String Progressive Metal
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
        <div className="pk-print-sheet">
          {/* PHOTO STRIP */}
          <section className="pk-blk pk-strip-blk">
            <div className="pk-photo-strip">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/gallery/mv-eight-string-halo.jpg" alt="Eight-string guitar" loading="eager" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/gallery/mv-drums-mono.jpg" alt="Drums" loading="eager" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/gallery/mv-piano-keys.jpg" alt="Piano and keys" loading="eager" />
            </div>
          </section>

          {/* 01 BIOGRAPHY */}
          <section className="pk-blk">
            <div className="pk-blk-head">
              <span className="pk-blk-n">01</span>
              <span className="pk-blk-l">Biography</span>
            </div>
            <h2 className="pk-h2 display">
              Redefining <em>alternative metal</em> out of India
            </h2>
            <div className="pk-two">
              <div className="pk-text">
                <p>
                  Shaan Belchada is a Bengaluru-based <span className="hl">singer-songwriter, award-winning composer and multi-instrumentalist</span>{' '}
                  who is <span className="hl">redefining the alternative metal scene pouring out of India</span>. Having started
                  music behind a drum kit at the <strong>age of three</strong> — and now at <strong>14 years old</strong>{' '}
                  commanding <strong>more than twenty instruments</strong> — his arrangements stay uncompromisingly heavy with{' '}
                  <strong>eight-string guitar riffs</strong> while weaving in <strong>smooth, expressive vocals</strong> and{' '}
                  <strong>jazz elements heard directly in his piano playing</strong>.
                </p>
                <p>
                  Trained in <strong>Western classical piano and drums</strong>, with roots in{' '}
                  <strong>Hindustani classical music</strong>, Shaan taught himself eight-string guitar, five-string bass,
                  violin, synthesizers, and more by ear. He is both a{' '}
                  <span className="hl">national solo-instrumentalist champion</span> and winner of{' '}
                  <span className="hl">Track of the Year (Rock) at the IFP (India Film Project) festival</span> — Asia&apos;s
                  largest creativity and culture festival — for composing the original track <em>&ldquo;Monster Inside.&rdquo;</em>
                </p>
                <p>
                  Following his debut album <em>Echoes of the Undiscovered Earth</em> and solo-piano EP <em>The Harrowing</em>,
                  Shaan is <strong>an artist to watch closely</strong>. Releasing in{' '}
                  <strong>January 2027 under Merchant Records</strong>, his upcoming record <em>Words on a Paper</em>{' '}
                  unfolds as a boldly creative <strong>concept album</strong> emerging from India —{' '}
                  <strong>every lyric, vocal, piano passage and heavy guitar arrangement written, performed and produced by Shaan alone.</strong>
                </p>
                <div className="pk-quote">&ldquo;{c.text.quote}&rdquo;</div>
              </div>
              <aside className="facts pk-facts">
                <div className="facts-title">Quick Reference</div>
                {[
                  ['Artist', artist.fullName],
                  ['Age & Journey', `${artist.age} years old · Started music at age ${artist.startedAge} (${artist.yearsPlaying} years)`],
                  ['Based In', artist.city],
                  ['Signature Sound', 'Heavy 8-String Metal · Smooth Vocals · Jazz Piano'],
                  ['Instruments', `${artist.instrumentsCount} and counting`],
                  ['Training', 'Western Classical · Hindustani Classical · Self-taught'],
                  ['Role', 'Singer-Songwriter · Award-Winning Composer · Producer'],
                  ['Recognition', 'National Solo Champion · Award-Winning Composer'],
                  ['IFP Festival Award', 'Track of the Year (Rock) — "Monster Inside"'],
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
          </section>
        </div>

        <div className="pk-print-sheet pk-sheet-bios">
          {/* 02 BIOS */}
          <section className="pk-blk">
            <div className="pk-blk-head">
              <span className="pk-blk-n">02</span>
              <span className="pk-blk-l">Approved Copy-Paste Bios</span>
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
        </div>

        <div className="pk-print-sheet">
          {/* 03 DISCOGRAPHY */}
          <section className="pk-blk">
            <div className="pk-blk-head">
              <span className="pk-blk-n">03</span>
              <span className="pk-blk-l">Discography</span>
            </div>
            <h2 className="pk-h2 display">
              The music <em>so far</em>
            </h2>
            <div className="pk-award-single">
              <div>
                <div className="pk-disc-meta">★ IFP Festival Winner · {awardTrack.award}</div>
                <h3 className="pk-disc-title display">{awardTrack.title}</h3>
                <p className="pk-disc-desc" style={{ marginBottom: 8 }}>{awardTrack.desc}</p>
                <a className="pk-disc-link" href={awardTrack.spotifyUrl} target="_blank" rel="noopener">
                  Listen to &ldquo;{awardTrack.title}&rdquo; on Spotify →
                </a>
              </div>
              <div className="pk-award-embed">
                <iframe
                  src={`https://open.spotify.com/embed/track/${awardTrack.spotifyTrackId}?utm_source=generator&theme=0`}
                  height={80}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`${awardTrack.title} on Spotify`}
                />
              </div>
            </div>
            {c.releases.map((r) => {
              const cover =
                r.slug === 'echoes-of-the-undiscovered-earth'
                  ? c.images.coverEchoes
                  : r.slug === 'the-harrowing'
                    ? c.images.coverHarrowing
                    : c.images.coverWordsOnPaper || r.cover;
              return (
                <div className="pk-disc" key={r.slug}>
                  <div className="pk-disc-art">
                    {cover ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={cover} alt={`${r.title} cover`} width={420} height={420} loading="eager" />
                    ) : (
                      <div className="pk-wp-mini">
                        <div className="t">{r.title}</div>
                        <div className="y">{r.date}</div>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="pk-disc-meta">
                      {r.kind} · {r.date}
                      {r.trackCount ? ` · ${r.trackCount} Tracks` : ''}
                    </div>
                    <h3 className="pk-disc-title display">{r.title}</h3>
                    <p className="pk-disc-desc">{r.desc}</p>
                    {r.tracks && r.tracks.length > 0 && (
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
                        Listen on Spotify →
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        </div>

        <div className="pk-print-sheet">
          {/* 04 INSTRUMENTS & IDENTITY */}
          <section className="pk-blk">
            <div className="pk-blk-head">
              <span className="pk-blk-n">04</span>
              <span className="pk-blk-l">Multi-Instrumentalist &amp; Sound</span>
            </div>
            <h2 className="pk-h2 display">
              One player, <em>twenty voices</em>
            </h2>
            <div className="inst-bento pk-inst-bento">
              {instruments.map((it) => (
                <div className="inst-cell" key={it.name}>
                  <span className="inst-idx">{it.idx}</span>
                  <div className="inst-name">{it.name}</div>
                  <div className="inst-sub">{it.sub}</div>
                </div>
              ))}
            </div>

            <div className="pillars pk-pillars">
              {pillars.map((p) => (
                <div className="pillar pk-pillar" key={p.t}>
                  <div className="pillar-t">{p.t}</div>
                  <div className="pillar-s">{p.s}</div>
                  <p>{p.p}</p>
                </div>
              ))}
            </div>
            <div className="gtags">
              {genreTags.map((g) => (
                <span className={`gtag${g.hot ? ' hot' : ''}`} style={{ borderRadius: 9999 }} key={g.t}>
                  {g.t}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="pk-print-sheet pk-print-sheet-last">
          {/* 05 PRESS ASSETS */}
          <section className="pk-blk pk-assets-blk">
            <div className="pk-blk-head">
              <span className="pk-blk-n">05</span>
              <span className="pk-blk-l">Approved Press Assets</span>
            </div>
            <h2 className="pk-h2 display">
              Photos, logos &amp; <em>artwork</em>
            </h2>
            <PressAssetsGrid className="pk-assets" />
            <div className="pk-usage">
              <b>Usage Guidelines</b>Credit photos to &ldquo;Courtesy of Shaan Belchada&rdquo;. Always spell the artist name{' '}
              <strong style={{ color: 'var(--cream)' }}>Shaan Belchada</strong>. Logos and artwork must not be stretched,
              recoloured, or cropped.
            </div>
          </section>

          {/* 06 LINKS & CONTACT */}
          <section className="pk-blk">
            <div className="pk-blk-head">
              <span className="pk-blk-n">06</span>
              <span className="pk-blk-l">Links &amp; Management Contact</span>
            </div>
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

            <div className="pk-contact">
              <div>
                <h2 className="pk-contact-h display">
                  Bookings, collaborations &amp; <em>press enquiries</em>
                </h2>
                <p style={{ fontSize: 13.5, color: 'var(--ash)', marginTop: 12 }}>
                  Based in {artist.city} · Available for live bookings, features &amp; collaborations
                </p>
              </div>
              <div>
                <div className="mgr-l">{contact.managerRole}</div>
                <div className="mgr-n">{c.contact.managerName}</div>
                <div className="mgr-row">
                  <span className="mgr-k">Phone / WhatsApp</span>
                  <span className="mgr-v">
                    <a href={`tel:${c.contact.phone.replace(/[^+\d]/g, '')}`}>{c.contact.phone}</a>
                  </span>
                </div>
                <div className="mgr-row">
                  <span className="mgr-k">Management Email</span>
                  <span className="mgr-v">
                    <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
                  </span>
                </div>
                <div className="mgr-row">
                  <span className="mgr-k">Bookings &amp; General</span>
                  <span className="mgr-v" style={{ fontSize: 14 }}>
                    <a href={`mailto:${contact.bookingsEmail}`}>{contact.bookingsEmail}</a>
                    {' · '}
                    <a href={`mailto:${contact.generalEmail}`}>{contact.generalEmail}</a>
                  </span>
                </div>
                <div className="mgr-scope">{contact.scope}</div>
              </div>
            </div>
          </section>

          <div className="pk-footer">
            <div className="pk-footer-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sb-monogram-white.png" alt="" width={26} height={26} />
              Shaan Belchada
            </div>
            <div>Electronic Press Kit · {artist.pressKitYear} · shaanbelchada.com</div>
          </div>
        </div>
      </div>
      <ClientFX />
    </div>
  );
}
