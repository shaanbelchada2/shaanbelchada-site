import BrandIcon, { BRAND_COLORS, type Brand } from './BrandIcon';
import type { SiteLinks } from '@/lib/cms';

export default function Connect({ links }: { links: SiteLinks }) {
  const socials: { brand: Brand; p: string; h: string; a: string; href: string }[] = [
    { brand: 'spotify', p: 'Spotify', h: 'Shaan Belchada', a: 'Stream all releases', href: links.spotify },
    { brand: 'apple', p: 'Apple Music', h: 'Shaan Belchada', a: 'Listen on Apple Music', href: links.appleMusic },
    { brand: 'youtube', p: 'YouTube', h: '@ShaanBelchada', a: 'Originals · Covers', href: links.youtube },
    { brand: 'instagram', p: 'Instagram', h: '@shaanbelchada', a: 'Behind the music · Reels', href: links.instagram },
    { brand: 'facebook', p: 'Facebook', h: 'Shaan Belchada', a: 'Follow on Facebook', href: links.facebook },
    { brand: 'linktree', p: 'Linktree', h: '@ShaanBelchada', a: 'All links in one place', href: links.linktree },
  ];
  return (
    <section id="connect">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">07</span>
          <span className="chapter-l">Find Shaan Online</span>
        </div>
        <h2 className="h2 display rv">
          Follow &amp; <em>stream</em>
        </h2>

        <div className="socials rv">
          {socials.map((s) => (
            <a
              className="soc"
              key={s.brand}
              href={s.href}
              target="_blank"
              rel="noopener"
              style={{ ['--brand' as string]: BRAND_COLORS[s.brand] }}
            >
              <span className="soc-logo">
                <BrandIcon brand={s.brand} size={26} />
              </span>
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
