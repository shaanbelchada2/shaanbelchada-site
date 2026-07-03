import { links } from '@/lib/content';

const socials = [
  { p: 'Spotify', h: 'Shaan Belchada', a: 'Stream all releases', href: links.spotify },
  { p: 'Apple Music', h: 'Shaan Belchada', a: 'Listen on Apple Music', href: links.appleMusic },
  { p: 'YouTube', h: '@ShaanBelchada', a: 'Originals · Covers', href: links.youtube },
  { p: 'Instagram', h: '@shaanbelchada', a: 'Behind the music · Reels', href: links.instagram },
  { p: 'Facebook', h: 'Shaan Belchada', a: 'Follow on Facebook', href: links.facebook },
  { p: 'Linktree', h: '@ShaanBelchada', a: 'All links in one place', href: links.linktree },
];

export default function Connect() {
  return (
    <section id="connect">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">08</span>
          <span className="chapter-l">Find Shaan Online</span>
        </div>
        <h2 className="h2 display rv">
          Follow &amp; <em>stream</em>
        </h2>

        <div className="socials rv">
          {socials.map((s) => (
            <a className="soc" key={s.p} href={s.href} target="_blank" rel="noopener">
              <div className="soc-p">{s.p}</div>
              <div className="soc-h">{s.h}</div>
              <div className="soc-a">{s.a}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
