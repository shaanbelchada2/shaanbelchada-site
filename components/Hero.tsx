import Image from 'next/image';
import { artist, stats } from '@/lib/content';
import HeroStage from './HeroStage';
import type { SiteImages, SiteLinks } from '@/lib/cms';

const STAT_TIPS = [
  'Drums, piano, guitar, bass, synths, vocals — and 14 more',
  'A decade at the kit, and counting',
  'Completed the highest conservatoire performance grade with top honours',
  'First place in a national solo-instrumentalist competition',
];

export default function Hero({ tagline, images, links }: { tagline: string; images: SiteImages; links: SiteLinks }) {
  return (
    <header className="hero" id="hero">
      <HeroStage images={images} />
      <div className="hero-shade" />
      <div className="hero-frame" />

      <div className="hero-top">
        <Image className="hero-logo" src="/images/sb-monogram-white.png" alt="SB monogram" width={64} height={64} />
      </div>

      <div className="hero-body">
        <div className="hero-eyebrow">
          {artist.city} · Age {artist.age}
        </div>
        <h1 className="hero-name display">
          Shaan<span className="row2">Belchada</span>
        </h1>
        <div className="hero-sub">
          <p className="serif-i">{tagline}</p>
        </div>
        <p className="hero-roles">
          {artist.roles.map((r, i) => (
            <span key={r}>
              {i > 0 && <em> / </em>}
              {r}
            </span>
          ))}
        </p>

        <div className="hero-ctas">
          <a className="btn btn-red" href={links.spotify} target="_blank" rel="noopener">
            ▶&nbsp; Stream on Spotify
          </a>
          <a className="btn btn-ghost" href="#videos">
            Watch
          </a>
          <a className="btn btn-ghost" href="#press">
            Press Kit
          </a>
        </div>

        <div className="hero-stats">
          {stats.map((s, i) => (
            <div className="hstat tip" data-tip={STAT_TIPS[i]} tabIndex={0} key={s.l}>
              <div className="hstat-n">{s.n}</div>
              <div className="hstat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
