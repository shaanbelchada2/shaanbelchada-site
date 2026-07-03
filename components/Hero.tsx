import Image from 'next/image';
import { artist, site, stats, links } from '@/lib/content';

export default function Hero() {
  return (
    <header className="hero" id="hero">
      <div className="hero-photo">
        <Image
          src="/images/shaan-hero.jpg"
          alt="Shaan Belchada — vocals, keys and drums in the studio"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-frame" />

      <div className="hero-top">
        <div className="hero-tag">
          <b>●</b>&nbsp; Official Website · {artist.pressKitYear}
        </div>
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
          <p className="serif-i">{site.tagline}</p>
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
          {stats.map((s) => (
            <div className="hstat" key={s.l}>
              <div className="hstat-n">{s.n}</div>
              <div className="hstat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
