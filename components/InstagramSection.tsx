import { instagram, links } from '@/lib/content';

/**
 * Instagram / Latest — curated grid.
 * Reads instagram.posts from content.ts. Each card links to a real post
 * (or the profile as a graceful fallback until permalinks are added).
 * If an official Graph API token becomes available later, this component
 * can be swapped for a live fetch without touching the rest of the site.
 */
export default function InstagramSection() {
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
          <a className="btn btn-ghost rv" href={links.instagram} target="_blank" rel="noopener">
            Follow {instagram.handle} →
          </a>
        </div>

        <div className="ig-grid rv">
          {instagram.posts.map((post, i) => (
            <a
              className="igcard"
              key={i}
              href={post.permalink}
              target="_blank"
              rel="noopener"
              aria-label={`Instagram ${post.kind}: ${post.caption}`}
            >
              {'thumb' in post && (post as { thumb?: string }).thumb && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={(post as { thumb?: string }).thumb} alt={post.caption} loading="lazy" />
              )}
              <span className="ig-kind">{post.kind}</span>
              <div className="ig-cap">{post.caption}</div>
              <div className="ig-view">View on Instagram →</div>
            </a>
          ))}
        </div>

        <p className="ig-note">
          See everything live on{' '}
          <a href={links.instagram} target="_blank" rel="noopener">
            Instagram {instagram.handle}
          </a>
        </p>
      </div>
    </section>
  );
}
