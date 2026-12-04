import { instagram } from '@/lib/content';
import BrandIcon from './BrandIcon';
import type { SiteLinks } from '@/lib/cms';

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
          <div className="ig-showcase rv">
            <div className="ig-side-card">
              <span className="epk-sc-kicker">Studio · Stage · Reels</span>
              <h3 className="display ig-side-title">Inside the studio &amp; eight-string sessions.</h3>
              <p className="ig-side-desc">
                Follow live studio tracking, multi-instrument breakdowns, drum and jazz-piano playthroughs, and updates
                leading into <em>Words on a Paper</em> (January 2027 · Merchant Records).
              </p>
              <div className="ig-side-tags">
                <span>8-String Playthroughs</span>
                <span>Studio Tracking</span>
                <span>Drum &amp; Piano Clips</span>
                <span>Behind Words on a Paper</span>
              </div>
              <a className="btn btn-red" href={links.instagram} target="_blank" rel="noopener" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
                <BrandIcon brand="instagram" size={16} /> Open {instagram.handle} →
              </a>
            </div>
            <div className="ig-profile">
              <iframe
                src="https://www.instagram.com/shaanbelchada.official/embed"
                title="Instagram feed — @shaanbelchada.official"
                loading="lazy"
                allow="encrypted-media"
                scrolling="no"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
