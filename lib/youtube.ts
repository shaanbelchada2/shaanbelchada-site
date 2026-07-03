/**
 * Live YouTube feed — fetched server-side from the channel's public RSS.
 * No API key required (RSS never expires), revalidated hourly.
 * A hardcoded fallback keeps the Videos section populated even if the
 * fetch ever fails (offline build, YouTube hiccup, etc.).
 */
import { youtube } from './content';

export type Video = {
  id: string;
  title: string;
  published: string; // ISO date
  views?: number;
  thumb: string;
  url: string;
};

/** Snapshot captured 2026-07-03 — used if the live RSS fetch fails. */
const FALLBACK: Video[] = [
  { id: 'N29p9hxApX0', title: "13 Year Old Attempts Tigran Hamasyan's 'Entertain Me' | Insanely Complex", published: '2026-06-21', views: 4260 },
  { id: '0Sj-e-gt4u0', title: 'Pelgirosa — Javier Reyes', published: '2026-05-13', views: 12706 },
  { id: 'D1SJcJOrNA4', title: 'Can you resist this Them Changes piano groove?', published: '2026-05-12', views: 4548 },
  { id: 'XT5wSHqrrXs', title: 'Chimera — Polyphia on piano', published: '2026-06-05', views: 1670 },
  { id: 'bQHG9pqTdPg', title: 'Human Nature — Michael Jackson (Piano Solo)', published: '2026-05-07', views: 1001 },
  { id: 'kUX3VbgZceY', title: 'Toto — Rosanna (Drum Cover)', published: '2026-04-30', views: 1488 },
].map((v) => ({
  ...v,
  thumb: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  url: `https://www.youtube.com/watch?v=${v.id}`,
}));

function unescapeXml(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function parseFeed(xml: string): Video[] {
  const entries = xml.match(/<entry>([\s\S]*?)<\/entry>/g) ?? [];
  const videos: Video[] = [];
  for (const e of entries) {
    const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    const title = e.match(/<title>([^<]*)<\/title>/)?.[1];
    const published = e.match(/<published>([^<]+)<\/published>/)?.[1];
    const views = e.match(/views="(\d+)"/)?.[1];
    if (!id || !title) continue;
    videos.push({
      id,
      title: unescapeXml(title),
      published: published ?? '',
      views: views ? Number(views) : undefined,
      thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${id}`,
    });
  }
  return videos;
}

/**
 * Returns the latest videos from the channel. Cached for 1 hour by Next.
 * @param limit number of videos to return
 */
export async function getLatestVideos(limit = 6): Promise<Video[]> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtube.channelId}`;
  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: 3600 }, // refresh hourly
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ShaanBelchadaSite/1.0)' },
    });
    if (!res.ok) throw new Error(`RSS ${res.status}`);
    const xml = await res.text();
    const videos = parseFeed(xml);
    if (videos.length === 0) throw new Error('empty feed');
    return videos.slice(0, limit);
  } catch {
    return FALLBACK.slice(0, limit);
  }
}
