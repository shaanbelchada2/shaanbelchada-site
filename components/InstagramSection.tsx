import { instagram } from '@/lib/content';
import BrandIcon from './BrandIcon';
import type { SiteLinks } from '@/lib/cms';

/**
 * Latest · Instagram — real content, inline.
 * - When `instagram.reels` has permalinks: each renders as an official
 *   Instagram embed iframe (…/embed/captioned) — playable inline.
 * - Until then: the official PROFILE embed shows his live feed grid inline
 *   (real thumbnails, always current), plus a follow CTA.
 * No API credentials required for either.
 */

function embedUrl(permalink: string): string {
  const clean = permalink.split('?')[0].replace(/\/$/, '');
  return `${clean}/embed/captioned/`;
}

export default function InstagramSection({ reels, links }: { reels: string[]; links: SiteLinks }) {
  const hasReels = reels.length > 0;

  return (
    <section id="latest">
      <div className="wrap">
        <div className="ig-head">
          <div>
            <div className="chapter rv" style={{ marginBottom: 8 }}>
              <span className="chapter-n">06</span>
              <span className="chapter-l">Latest · Instagram</span>
            </div>
            <h2 className="h2 display rv" style={{ marginBottom: 0 }}>
              From the <em>feed</em>
            </h2>
          </div>
          <a className="btn btn-ghost rv ig-follow" href={links.instagram} target="_blank" rel="noopener">
            <BrandIcon brand="instagram" size={16} color="#E1306C" />
            Follow {instagram.handle} →
          </a>
        </div>

        {hasReels ? (
          <div className="ig-embeds rv">
            {reels.slice(0, 6).map((r) => (
              <div className="ig-embed" key={r}>
                <iframe
                  src={embedUrl(r)}
                  title="Instagram reel by Shaan Belchada"
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  scrolling="no"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="ig-profile rv">
            <iframe
              src="https://www.instagram.com/shaanbelchada.official/embed"
              title="Instagram feed — @shaanbelchada.official"
              loading="lazy"
              allow="encrypted-media"
              scrolling="no"
            />
          </div>
        )}

        <p className="ig-note rv">
          Everything live on{' '}
          <a href={links.instagram} target="_blank" rel="noopener">
            Instagram {instagram.handle}
          </a>
        </p>
      </div>
    </section>
  );
}
