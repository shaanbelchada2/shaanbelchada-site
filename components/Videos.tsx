import type { Video } from '@/lib/youtube';
import type { SiteLinks } from '@/lib/cms';
import BrandIcon from './BrandIcon';

function timeAgo(iso: string): string {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 0) return 'today';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function views(n?: number): string {
  if (!n) return '';
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K views`;
  return `${n} views`;
}

export default function Videos({ videos, links }: { videos: Video[]; links: SiteLinks }) {
  return (
    <section id="videos" className="vid-band">
      <div className="wrap">
        <div className="vid-head">
          <div>
            <div className="chapter rv" style={{ marginBottom: 8 }}>
              <span className="chapter-n">04</span>
              <span className="chapter-l">Videos</span>
            </div>
            <h2 className="h2 display" data-scrub="up" style={{ marginBottom: 0 }}>
              Watch <em>Shaan play</em>
            </h2>
          </div>
          <a className="btn btn-ghost rv" href={links.youtube} target="_blank" rel="noopener" style={{ gap: 10 }}>
            <BrandIcon brand="youtube" size={17} color="#FF0000" /> All videos on YouTube →
          </a>
        </div>

        <div className="vid-grid">
          {videos.map((v, i) => (
            <a className="vcard" data-scrub="up" data-scrub-offset={(i % 3) * 0.07} key={v.id} href={v.url} target="_blank" rel="noopener">
              <div className="vthumb">
                {/* Remote YouTube thumbnails use a plain img for reliability */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.thumb} alt={`Shaan Belchada — ${v.title} (Official Music Video)`} loading="lazy" />
                <div className="vplay">
                  <span />
                </div>
              </div>
              <div className="vmeta">
                <div className="vtitle">{v.title}</div>
                <div className="vsub">
                  {v.views ? <b>{views(v.views)}</b> : <b>YouTube</b>}
                  {v.published && <span>{timeAgo(v.published)}</span>}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
