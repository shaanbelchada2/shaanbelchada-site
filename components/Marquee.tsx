import { artist } from '@/lib/content';

export default function Marquee() {
  const items = ['IFP Award-Winning Composer', 'National Solo Champion', ...artist.genres, 'Words on a Paper — Merchant Records · Jan 2027'];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" id="mq">
        {items.map((t) => (
          <span key={t}>
            {t} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
