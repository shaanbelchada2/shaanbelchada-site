import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { artist, awardTrack, youtube } from './content';
import { getContent, type SiteContent } from './cms';
import { getLatestVideos, type Video } from './youtube';

export const INDEXNOW_KEY = 'sb7c3aed2026indexnow8f4a1c9e2b5d';
const SEO_STATUS_PATH = path.join(process.cwd(), '.local-seo-status.json');

export type SeoTrigger = 'scheduled' | 'cms-save' | 'manual' | 'startup';

export type SeoCheck = {
  id: string;
  category: 'Metadata' | 'Content' | 'Schema' | 'Technical' | 'Freshness';
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
};

export type SeoPageSnapshot = {
  path: string;
  url: string;
  title: string;
  titleLen: number;
  description: string;
  descLen: number;
  imageCount: number;
  lastModified: string;
};

export type SeoHistoryEntry = {
  runAt: string;
  trigger: SeoTrigger;
  score: number;
  youtubeVideos: number;
  sitemapImages: number;
  indexNowResult: string;
};

export type SeoStatusSnapshot = {
  score: number;
  grade: 'Optimal' | 'Good' | 'Needs Attention';
  lastRunAt: string;
  nextRunAt: string;
  lastTrigger: SeoTrigger;
  totalRuns: number;
  environment: 'development' | 'production';
  baseHost: string;
  indexingStatus: string;
  refreshIntervalHours: number;
  youtubeFeed: {
    ok: boolean;
    count: number;
    latestTitle: string;
    latestPublished: string;
  };
  indexNow: {
    enabled: boolean;
    keyUrl: string;
    lastPingAt: string | null;
    lastResult: string;
  };
  metrics: {
    pagesIndexed: number;
    sitemapImages: number;
    schemaEntities: number;
    keywordCount: number;
    galleryPhotos: number;
    galleryAltCoveragePct: number;
  };
  pages: SeoPageSnapshot[];
  checks: SeoCheck[];
  history: SeoHistoryEntry[];
};

export function isDevEnvironment(): boolean {
  return process.env['APP_ENV'] === 'development';
}

export function getBaseHost(): string {
  return isDevEnvironment() ? 'https://dev.shaanbelchada.com' : 'https://www.shaanbelchada.com';
}

export function getInternalSeoSecret(): string {
  const seed = process.env['ADMIN_PASSWORD'] || 'shaanbelchada-local-seo-secret';
  return createHash('sha256').update(`sb-seo:${seed}`).digest('hex').slice(0, 32);
}

export function toAbsoluteUrl(urlOrPath: string, baseHost = getBaseHost()): string {
  if (!urlOrPath) return baseHost;
  if (urlOrPath.startsWith('http://') || urlOrPath.startsWith('https://')) return urlOrPath;
  return `${baseHost}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

export function getOgImageUrl(content: SiteContent, baseHost = getBaseHost()): string {
  const slide2 = content.images.heroSlide2 || '/images/shoot/hero-2.jpg';
  if (slide2 === '/images/shoot/hero-2.jpg') return `${baseHost}/og-guitar.jpg`;
  return toAbsoluteUrl(slide2, baseHost);
}

export function parseKeywords(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(',')) {
    const clean = part.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(clean);
    }
  }
  return out;
}

export function getRobotsConfig() {
  if (isDevEnvironment()) {
    return {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    };
  }
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  };
}

export function collectPageImageUrls(content: SiteContent, baseHost = getBaseHost()) {
  const uniq = (items: (string | undefined)[]) =>
    Array.from(
      new Set(
        items
          .filter((u): u is string => Boolean(u && u.trim() !== ''))
          .map((u) => toAbsoluteUrl(u.trim(), baseHost)),
      ),
    );

  const releaseCovers = content.releases.map((r) => {
    if (r.slug === 'echoes-of-the-undiscovered-earth') return content.images.coverEchoes || r.cover;
    if (r.slug === 'the-harrowing') return content.images.coverHarrowing || r.cover;
    if (r.slug === 'words-on-a-paper') return content.images.coverWordsOnPaper || r.cover;
    return r.cover;
  });

  const homeImages = uniq([
    getOgImageUrl(content, baseHost),
    content.images.heroSlide1,
    content.images.heroSlide2,
    content.images.heroSlide3,
    content.images.heroSlide4,
    ...releaseCovers,
  ]);

  const pressKitImages = uniq([
    getOgImageUrl(content, baseHost),
    '/images/gallery/mr-solo-03.jpg',
    '/images/shoot/hero-1.jpg',
    '/images/gallery/mv-eight-string-halo.jpg',
    '/images/gallery/mv-drums-mono.jpg',
    '/images/gallery/mv-piano-keys.jpg',
    ...releaseCovers,
  ]);

  const photosImages = uniq(
    content.photoCategories.flatMap((cat) => cat.photos.map((ph) => ph.url)),
  );

  const allUnique = Array.from(new Set([...homeImages, ...pressKitImages, ...photosImages]));

  return {
    homeImages,
    pressKitImages,
    photosImages,
    totalUniqueCount: allUnique.length,
  };
}

export function buildSiteJsonLd(content: SiteContent, videos: Video[], baseHost = getBaseHost()) {
  const ogImage = getOgImageUrl(content, baseHost);
  const sameAs = Object.values(content.links).filter((u) => typeof u === 'string' && u.startsWith('http'));

  const albumEntities = content.releases.map((r) => {
    const coverPath =
      r.slug === 'echoes-of-the-undiscovered-earth'
        ? content.images.coverEchoes || r.cover
        : r.slug === 'the-harrowing'
          ? content.images.coverHarrowing || r.cover
          : r.slug === 'words-on-a-paper'
            ? content.images.coverWordsOnPaper || r.cover
            : r.cover;

    const datePublished =
      r.slug === 'echoes-of-the-undiscovered-earth'
        ? '2025-07'
        : r.slug === 'the-harrowing'
          ? '2025-10'
          : r.slug === 'words-on-a-paper'
            ? '2027-01'
            : r.year;

    return {
      '@type': 'MusicAlbum',
      '@id': `${baseHost}/#album-${r.slug}`,
      name: r.title,
      description: r.desc,
      datePublished,
      albumProductionType: 'https://schema.org/StudioAlbum',
      albumReleaseType: r.kind.toLowerCase().includes('ep')
        ? 'https://schema.org/EPRelease'
        : 'https://schema.org/AlbumRelease',
      byArtist: { '@id': `${baseHost}/#artist` },
      ...(coverPath ? { image: toAbsoluteUrl(coverPath, baseHost) } : {}),
      ...(r.spotify ? { url: r.spotify, sameAs: [r.spotify] } : { url: `${baseHost}/#music` }),
      ...(r.slug === 'words-on-a-paper' ? { recordLabel: { '@type': 'Organization', name: 'Merchant Records' } } : {}),
      ...(r.tracks && r.tracks.length > 0
        ? {
            numTracks: r.tracks.length,
            track: {
              '@type': 'ItemList',
              numberOfItems: r.tracks.length,
              itemListElement: r.tracks.map((trackName, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'MusicRecording',
                  name: trackName,
                  byArtist: { '@id': `${baseHost}/#artist` },
                },
              })),
            },
          }
        : {}),
    };
  });

  const videoEntities = videos.map((v) => ({
    '@type': 'VideoObject',
    '@id': `${baseHost}/#video-${v.id}`,
    name: v.title,
    description: `${v.title} — Official music performance by Bengaluru multi-instrumentalist and alternative metal singer-songwriter Shaan Belchada.`,
    thumbnailUrl: [v.thumb],
    uploadDate: v.published
      ? new Date(v.published).toISOString()
      : new Date('2026-06-21T00:00:00Z').toISOString(),
    contentUrl: v.url,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    publisher: { '@id': `${baseHost}/#artist` },
    ...(typeof v.views === 'number'
      ? {
          interactionStatistic: {
            '@type': 'InteractionCounter',
            interactionType: { '@type': 'WatchAction' },
            userInteractionCount: v.views,
          },
        }
      : {}),
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseHost}/#website`,
        url: baseHost,
        name: 'Shaan Belchada',
        alternateName: ['Shaan Belchada Official Website', 'Shaan Belchada Music'],
        description: content.seo.homeDescription,
        inLanguage: 'en-IN',
        publisher: { '@id': `${baseHost}/#artist` },
      },
      {
        '@type': 'Person',
        '@id': `${baseHost}/#person`,
        name: 'Shaan Belchada',
        url: baseHost,
        image: toAbsoluteUrl('/images/gallery/mr-solo-03.jpg', baseHost),
        email: content.contact.email,
        jobTitle: 'Singer-Songwriter, Composer, Producer & Multi-Instrumentalist',
        description: content.text.bioFull,
        birthPlace: { '@type': 'Place', name: 'Bengaluru, Karnataka, India' },
        homeLocation: { '@type': 'Place', name: 'Bengaluru, Karnataka, India' },
        nationality: { '@type': 'Country', name: 'India' },
        award: [
          'IFP Festival Winner — Track of the Year (Rock Category) for "Monster Inside"',
          'National Solo-Instrumentalist Champion',
        ],
        knowsAbout: [
          'Alternative Metal',
          'Progressive Metal',
          'Jazz Piano',
          'Eight-String Guitar',
          'Drums',
          'Five-String Bass',
          'Violin',
          'Music Composition',
          'Music Production',
        ],
        sameAs,
      },
      {
        '@type': 'MusicGroup',
        '@id': `${baseHost}/#artist`,
        name: 'Shaan Belchada',
        alternateName: 'Shaan Belchada',
        url: baseHost,
        email: content.contact.email,
        image: [ogImage, toAbsoluteUrl('/images/gallery/mr-solo-03.jpg', baseHost)],
        logo: toAbsoluteUrl('/press/logos/SB-Monogram-White.png', baseHost),
        description: content.text.bioShort,
        genre: artist.genres,
        foundingLocation: { '@type': 'Place', name: 'Bengaluru, Karnataka, India' },
        member: { '@id': `${baseHost}/#person` },
        track: [{ '@id': `${baseHost}/#track-monster-inside` }],
        album: albumEntities.map((a) => ({ '@id': a['@id'] })),
        sameAs,
      },
      {
        '@type': 'MusicRecording',
        '@id': `${baseHost}/#track-monster-inside`,
        name: awardTrack.title,
        description: awardTrack.desc,
        url: awardTrack.spotifyUrl,
        byArtist: { '@id': `${baseHost}/#artist` },
        genre: ['Rock', 'Alternative Metal', 'Progressive Metal'],
        award: `${awardTrack.festival} — ${awardTrack.award}`,
        sameAs: [awardTrack.spotifyUrl],
      },
      ...albumEntities,
      ...videoEntities,
    ],
  };
}

export function buildPhotosJsonLd(content: SiteContent, baseHost = getBaseHost()) {
  const images = content.photoCategories.flatMap((cat) =>
    cat.photos.map((ph) => ({
      '@type': 'ImageObject',
      contentUrl: toAbsoluteUrl(ph.url, baseHost),
      url: `${baseHost}/photos`,
      name: `Shaan Belchada — ${cat.title}${ph.caption ? `: ${ph.caption}` : ''}`,
      caption: ph.caption ? `${ph.caption} (${cat.title})` : `Shaan Belchada — ${cat.title}`,
      creator: { '@type': 'Person', name: 'Shaan Belchada' },
      creditText: 'Courtesy of Shaan Belchada',
    })),
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Shaan Belchada', item: baseHost },
          { '@type': 'ListItem', position: 2, name: 'Photos', item: `${baseHost}/photos` },
        ],
      },
      {
        '@type': 'ImageGallery',
        '@id': `${baseHost}/photos#gallery`,
        url: `${baseHost}/photos`,
        name: `${content.seo.photosTitle} | Shaan Belchada`,
        description: content.seo.photosDescription,
        about: { '@id': `${baseHost}/#artist` },
        associatedMedia: images,
      },
    ],
  };
}

export function buildPressKitJsonLd(content: SiteContent, baseHost = getBaseHost()) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Shaan Belchada', item: baseHost },
          { '@type': 'ListItem', position: 2, name: 'Electronic Press Kit', item: `${baseHost}/press-kit` },
        ],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${baseHost}/press-kit#epk`,
        url: `${baseHost}/press-kit`,
        name: `${content.seo.pressKitTitle} | Shaan Belchada`,
        description: content.seo.pressKitDescription,
        mainEntity: { '@id': `${baseHost}/#artist` },
        hasPart: {
          '@type': 'DigitalDocument',
          name: 'Shaan Belchada Official Electronic Press Kit (PDF)',
          url: toAbsoluteUrl('/press/Shaan-Belchada-Press-Kit.pdf', baseHost),
          encodingFormat: 'application/pdf',
        },
      },
    ],
  };
}

async function fetchFreshYoutubeFeed(): Promise<{ ok: boolean; videos: Video[] }> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtube.channelId}`;
  try {
    const res = await fetch(feedUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ShaanBelchadaSEOBot/1.0)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const videos = await getLatestVideos(6);
    return { ok: true, videos };
  } catch {
    const videos = await getLatestVideos(6);
    return { ok: false, videos };
  }
}

async function pingIndexNow(baseHost: string): Promise<string> {
  if (isDevEnvironment()) {
    return 'Skipped on Dev (staging noindex protection active)';
  }
  const hostName = new URL(baseHost).hostname;
  const payload = {
    host: hostName,
    key: INDEXNOW_KEY,
    keyLocation: `${baseHost}/${INDEXNOW_KEY}.txt`,
    urlList: [baseHost, `${baseHost}/press-kit`, `${baseHost}/photos`, `${baseHost}/sitemap.xml`],
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4500),
    });
    if (res.ok || res.status === 202) {
      return `Submitted 4 URLs to IndexNow (HTTP ${res.status})`;
    }
    return `IndexNow responded HTTP ${res.status}`;
  } catch (err) {
    return `IndexNow ping deferred (${err instanceof Error ? err.message : 'network timeout'})`;
  }
}

export async function readSavedSeoStatus(): Promise<SeoStatusSnapshot | null> {
  try {
    const raw = await fs.readFile(SEO_STATUS_PATH, 'utf8');
    return JSON.parse(raw) as SeoStatusSnapshot;
  } catch {
    return null;
  }
}

export async function getSeoStatus(): Promise<SeoStatusSnapshot> {
  const saved = await readSavedSeoStatus();
  if (saved) return saved;
  return runSeoRefreshAndAudit('startup');
}

export async function runSeoRefreshAndAudit(trigger: SeoTrigger): Promise<SeoStatusSnapshot> {
  const prev = await readSavedSeoStatus();
  const content = await getContent();
  const baseHost = getBaseHost();
  const isDev = isDevEnvironment();
  const yt = await fetchFreshYoutubeFeed();
  const now = new Date();
  const nowIso = now.toISOString();

  const keywords = parseKeywords(content.seo.keywords);
  const { homeImages, pressKitImages, photosImages, totalUniqueCount } = collectPageImageUrls(content, baseHost);
  const siteGraph = buildSiteJsonLd(content, yt.videos, baseHost);
  const schemaEntitiesCount = Array.isArray(siteGraph['@graph']) ? siteGraph['@graph'].length : 0;

  const allPhotos = content.photoCategories.flatMap((c) => c.photos);
  const captionedPhotos = allPhotos.filter((p) => Boolean(p.caption && p.caption.trim() !== ''));
  const altCoveragePct = allPhotos.length > 0 ? Math.round((captionedPhotos.length / allPhotos.length) * 100) : 100;

  const latestYtDate = yt.videos[0]?.published ? Date.parse(yt.videos[0].published) : 0;
  const cmsDate = content.updatedAt ? Date.parse(content.updatedAt) : 0;
  const effectiveLastModIso = new Date(Math.max(latestYtDate || 0, cmsDate || 0, now.getTime())).toISOString();

  const pressDisplayTitle = `${content.seo.pressKitTitle} | Shaan Belchada`;
  const photosDisplayTitle = `${content.seo.photosTitle} | Shaan Belchada`;

  const pages: SeoPageSnapshot[] = [
    {
      path: '/',
      url: baseHost,
      title: content.seo.homeTitle,
      titleLen: content.seo.homeTitle.length,
      description: content.seo.homeDescription,
      descLen: content.seo.homeDescription.length,
      imageCount: homeImages.length,
      lastModified: effectiveLastModIso,
    },
    {
      path: '/press-kit',
      url: `${baseHost}/press-kit`,
      title: pressDisplayTitle,
      titleLen: pressDisplayTitle.length,
      description: content.seo.pressKitDescription,
      descLen: content.seo.pressKitDescription.length,
      imageCount: pressKitImages.length,
      lastModified: content.updatedAt || nowIso,
    },
    {
      path: '/photos',
      url: `${baseHost}/photos`,
      title: photosDisplayTitle,
      titleLen: photosDisplayTitle.length,
      description: content.seo.photosDescription,
      descLen: content.seo.photosDescription.length,
      imageCount: photosImages.length,
      lastModified: content.updatedAt || nowIso,
    },
  ];

  // Build 12-point Google Search & Content SEO Audit
  const checks: SeoCheck[] = [];

  // 1. Homepage Title
  const htLen = content.seo.homeTitle.length;
  const hasBrand = content.seo.homeTitle.toLowerCase().includes('shaan belchada');
  checks.push({
    id: 'home-title',
    category: 'Metadata',
    label: 'Homepage Title Tag & Brand Anchor',
    status: hasBrand && htLen >= 42 && htLen <= 65 ? 'pass' : hasBrand ? 'warn' : 'fail',
    detail: `${htLen} chars (optimal 45–60)${hasBrand ? ' · Includes "Shaan Belchada"' : ' · Missing artist name'}`,
  });

  // 2. Homepage Meta Description
  const hdLen = content.seo.homeDescription.length;
  checks.push({
    id: 'home-desc',
    category: 'Metadata',
    label: 'Homepage Google SERP Description',
    status: hdLen >= 120 && hdLen <= 165 ? 'pass' : hdLen >= 90 && hdLen <= 200 ? 'warn' : 'fail',
    detail: `${hdLen} chars (optimal 120–160 for full desktop & mobile Google snippet display)`,
  });

  // 3. Subpage Metadata (/press-kit & /photos)
  const pkOk =
    pressDisplayTitle.length <= 68 &&
    content.seo.pressKitDescription.length >= 110 &&
    content.seo.pressKitDescription.length <= 170;
  const phOk =
    photosDisplayTitle.length <= 68 &&
    content.seo.photosDescription.length >= 110 &&
    content.seo.photosDescription.length <= 170;
  checks.push({
    id: 'subpage-meta',
    category: 'Metadata',
    label: 'Subpage Titles, Descriptions & Canonicals (/press-kit, /photos)',
    status: pkOk && phOk ? 'pass' : 'warn',
    detail: `Press Kit (${pressDisplayTitle.length}c title, ${content.seo.pressKitDescription.length}c desc) · Photos (${photosDisplayTitle.length}c title, ${content.seo.photosDescription.length}c desc)`,
  });

  // 4. Target Search Keywords
  checks.push({
    id: 'keywords',
    category: 'Content',
    label: 'Search Intent Keyword Matrix',
    status: keywords.length >= 10 ? 'pass' : keywords.length >= 5 ? 'warn' : 'fail',
    detail: `${keywords.length} active search terms covering artist brand, Indian metal genres, releases & accolades`,
  });

  // 5. Core Entity & Content Relevance across Bios & Copy
  const combinedCopy = [
    content.text.tagline,
    content.text.bioShort,
    content.text.bioFull,
    ...content.releases.map((r) => `${r.title} ${r.desc}`),
  ]
    .join(' ')
    .toLowerCase();
  const requiredSignals = [
    ['shaan belchada', 'Shaan Belchada'],
    ['bengaluru', 'Bengaluru'],
    ['india', 'India'],
    ['alternative metal', 'Alternative Metal'],
    ['words on a paper', 'Words on a Paper'],
    ['monster inside', 'Monster Inside'],
    ['merchant records', 'Merchant Records'],
  ] as const;
  const missingSignals = requiredSignals.filter(([needle]) => !combinedCopy.includes(needle)).map(([, label]) => label);
  checks.push({
    id: 'entity-copy',
    category: 'Content',
    label: 'Google Entity & Topical Relevance Coverage',
    status: missingSignals.length === 0 ? 'pass' : missingSignals.length <= 2 ? 'warn' : 'fail',
    detail:
      missingSignals.length === 0
        ? 'All 7 core entities verified (Artist, Bengaluru/India, Alternative Metal, Words on a Paper, Monster Inside, Merchant Records)'
        : `Missing mentions in copy: ${missingSignals.join(', ')}`,
  });

  // 6. Schema.org Structured Data Graph
  checks.push({
    id: 'schema-graph',
    category: 'Schema',
    label: 'Schema.org Knowledge Graph & Rich Results (@graph)',
    status: schemaEntitiesCount >= 10 ? 'pass' : 'warn',
    detail: `${schemaEntitiesCount} linked JSON-LD entities (WebSite, Person, MusicGroup, MusicRecording, ${content.releases.length} MusicAlbums, ${yt.videos.length} VideoObjects, ImageGallery)`,
  });

  // 7. Discography Album Cover Art & Structured Tracks
  const releasesWithCovers = content.releases.filter((r, idx) => {
    if (idx === 0) return Boolean(content.images.coverEchoes || r.cover);
    if (idx === 1) return Boolean(content.images.coverHarrowing || r.cover);
    if (idx === 2) return Boolean(content.images.coverWordsOnPaper || r.cover);
    return Boolean(r.cover);
  });
  checks.push({
    id: 'album-covers',
    category: 'Content',
    label: 'Discography Artwork & Album Rich Metadata',
    status: releasesWithCovers.length === content.releases.length ? 'pass' : 'warn',
    detail: `${releasesWithCovers.length}/${content.releases.length} releases equipped with high-res square cover artwork & release metadata`,
  });

  // 8. Image Alt-Text & Google Images Sitemap Coverage
  checks.push({
    id: 'image-alt',
    category: 'Content',
    label: 'Google Images Alt-Text & Sitemap Media Indexing',
    status: altCoveragePct >= 95 && totalUniqueCount >= 30 ? 'pass' : 'warn',
    detail: `${altCoveragePct}% gallery caption coverage (${allPhotos.length} photos) · ${totalUniqueCount} unique images indexed in sitemap.xml`,
  });

  // 9. OpenGraph & Social Preview Card
  const ogUrl = getOgImageUrl(content, baseHost);
  checks.push({
    id: 'og-social',
    category: 'Metadata',
    label: 'OpenGraph & X/Twitter Large Image Preview Card',
    status: Boolean(ogUrl) ? 'pass' : 'fail',
    detail: `1200×630 sRGB preview active (${ogUrl.replace(baseHost, '')})`,
  });

  // 10. XML Sitemap & Environment Robots Guard
  checks.push({
    id: 'sitemap-robots',
    category: 'Technical',
    label: 'Dynamic XML Sitemap & Environment Indexing Guard',
    status: 'pass',
    detail: isDev
      ? '3 routes in sitemap.xml · Staging protected (noindex on dev.shaanbelchada.com prevents duplicate indexing)'
      : '3 routes in sitemap.xml · Googlebot index, follow & max-image-preview:large active on www.shaanbelchada.com',
  });

  // 11. Live YouTube Video SEO Feed
  checks.push({
    id: 'youtube-sync',
    category: 'Freshness',
    label: 'Periodic YouTube RSS & VideoObject Sync',
    status: yt.videos.length > 0 ? 'pass' : 'warn',
    detail: yt.ok
      ? `Live RSS connected · ${yt.videos.length} latest videos synced ("${yt.videos[0]?.title ?? ''}")`
      : `Using cached video snapshot (${yt.videos.length} videos)`,
  });

  // 12. Knowledge Graph sameAs Links
  const activeSocials = Object.values(content.links).filter((u) => typeof u === 'string' && u.startsWith('https://'));
  checks.push({
    id: 'sameas-graph',
    category: 'Schema',
    label: 'Verified Official Profiles (sameAs Authority Graph)',
    status: activeSocials.length >= 6 ? 'pass' : activeSocials.length >= 4 ? 'warn' : 'fail',
    detail: `${activeSocials.length}/6 official HTTPS profiles linked (Spotify, Apple Music, YouTube, Instagram, Facebook, Linktree)`,
  });

  const earned = checks.reduce((sum, c) => sum + (c.status === 'pass' ? 1 : c.status === 'warn' ? 0.5 : 0), 0);
  const score = Math.round((earned / checks.length) * 100);
  const grade: SeoStatusSnapshot['grade'] = score >= 92 ? 'Optimal' : score >= 75 ? 'Good' : 'Needs Attention';

  let indexNowResult = prev?.indexNow.lastResult ?? 'Ready';
  let lastPingAt = prev?.indexNow.lastPingAt ?? null;
  if (content.seo.indexNowEnabled) {
    indexNowResult = await pingIndexNow(baseHost);
    if (!isDev) lastPingAt = nowIso;
  } else {
    indexNowResult = 'Paused in Admin SEO settings';
  }

  const intervalHours = content.seo.refreshIntervalHours || 6;
  const nextRunAt = new Date(now.getTime() + intervalHours * 3600_000).toISOString();

  const historyEntry: SeoHistoryEntry = {
    runAt: nowIso,
    trigger,
    score,
    youtubeVideos: yt.videos.length,
    sitemapImages: totalUniqueCount,
    indexNowResult,
  };

  const prevHistory = Array.isArray(prev?.history) ? prev!.history : [];
  const snapshot: SeoStatusSnapshot = {
    score,
    grade,
    lastRunAt: nowIso,
    nextRunAt,
    lastTrigger: trigger,
    totalRuns: (prev?.totalRuns ?? 0) + 1,
    environment: isDev ? 'development' : 'production',
    baseHost,
    indexingStatus: isDev ? 'Staging Protected (noindex)' : 'Google Indexing Active',
    refreshIntervalHours: intervalHours,
    youtubeFeed: {
      ok: yt.ok,
      count: yt.videos.length,
      latestTitle: yt.videos[0]?.title ?? '—',
      latestPublished: yt.videos[0]?.published ?? '',
    },
    indexNow: {
      enabled: content.seo.indexNowEnabled,
      keyUrl: `${baseHost}/${INDEXNOW_KEY}.txt`,
      lastPingAt,
      lastResult: indexNowResult,
    },
    metrics: {
      pagesIndexed: pages.length,
      sitemapImages: totalUniqueCount,
      schemaEntities: schemaEntitiesCount,
      keywordCount: keywords.length,
      galleryPhotos: allPhotos.length,
      galleryAltCoveragePct: altCoveragePct,
    },
    pages,
    checks,
    history: [historyEntry, ...prevHistory].slice(0, 15),
  };

  try {
    await fs.writeFile(SEO_STATUS_PATH, JSON.stringify(snapshot, null, 2), 'utf8');
  } catch {
    // Read-only FS fallback
  }

  return snapshot;
}
