import type { CSSProperties } from 'react';
import type { Release } from './content';

export type SectionId =
  | 'about'
  | 'music'
  | 'videos'
  | 'instruments'
  | 'identity'
  | 'instagram'
  | 'press'
  | 'connect'
  | 'contact';

export const ALL_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'About & Story' },
  { id: 'music', label: 'Discography & Covers' },
  { id: 'videos', label: 'YouTube Videos' },
  { id: 'instruments', label: '20+ Instruments' },
  { id: 'identity', label: 'Artistic Identity' },
  { id: 'instagram', label: 'Instagram Reels' },
  { id: 'press', label: 'Press Kit' },
  { id: 'connect', label: 'Streaming & Socials' },
  { id: 'contact', label: 'Bookings & Contact' },
];

export type SiteTheme = {
  preset: string;
  bg: string;
  bg2: string;
  panel: string;
  accent: string;
  accentHot: string;
  ink: string;
  muted: string;
  radius: 'sharp' | 'apple';
};

export const THEME_PRESETS: Record<string, Omit<SiteTheme, 'preset'> & { label: string }> = {
  obsidian: {
    label: 'Royal Violet',
    bg: '#07060d',
    bg2: '#0f0d19',
    panel: '#171326',
    accent: '#7c3aed',
    accentHot: '#a855f7',
    ink: '#f5f3ff',
    muted: '#a19bb8',
    radius: 'apple',
  },
  appleLight: {
    label: 'Apple Studio Light',
    bg: '#ffffff',
    bg2: '#f5f5f7',
    panel: '#fafafc',
    accent: '#0066cc',
    accentHot: '#0071e3',
    ink: '#1d1d1f',
    muted: '#6e6e73',
    radius: 'apple',
  },
  appleMidnight: {
    label: 'Apple Midnight',
    bg: '#000000',
    bg2: '#111113',
    panel: '#1d1d1f',
    accent: '#2997ff',
    accentHot: '#5ac8fa',
    ink: '#ffffff',
    muted: '#a1a1a6',
    radius: 'apple',
  },
  patreon: {
    label: 'Patreon Creator',
    bg: '#141414',
    bg2: '#1c1c20',
    panel: '#242429',
    accent: '#ff424d',
    accentHot: '#ff636c',
    ink: '#ffffff',
    muted: '#b3b3bc',
    radius: 'apple',
  },
  monochrome: {
    label: 'Luxury Monochrome',
    bg: '#050505',
    bg2: '#0d0d0f',
    panel: '#161618',
    accent: '#e4e4e7',
    accentHot: '#ffffff',
    ink: '#f5f5f7',
    muted: '#8e8e93',
    radius: 'apple',
  },
  monochromeNocturne: {
    label: 'Monochrome Nocturne',
    bg: '#050505',
    bg2: '#0e0016',
    panel: '#14001f',
    accent: '#e4e4e7',
    accentHot: '#ffffff',
    ink: '#f5f5f7',
    muted: '#8e8e93',
    radius: 'apple',
  },
};

function hexToRgbTuple(hex: string, fallback: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

function isLightHex(hex: string): boolean {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55;
}

export function getThemeStyle(theme: SiteTheme): CSSProperties {
  const bgRgb = hexToRgbTuple(theme.bg, '7, 6, 13');
  const panelRgb = hexToRgbTuple(theme.panel, '23, 19, 38');
  const inkRgb = hexToRgbTuple(theme.ink, '245, 243, 255');
  const accentRgb = hexToRgbTuple(theme.accent, '124, 58, 237');
  const accentHotRgb = hexToRgbTuple(theme.accentHot, '168, 85, 247');
  const lightAccent = isLightHex(theme.accent);
  const lightBg = isLightHex(theme.bg);

  return {
    '--bg': theme.bg,
    '--bg-2': theme.bg2,
    '--panel': theme.panel,
    '--red': theme.accent,
    '--red-hot': theme.accentHot,
    '--cream': theme.ink,
    '--ash': theme.muted,
    '--bg-rgb': bgRgb,
    '--panel-rgb': panelRgb,
    '--ink-rgb': inkRgb,
    '--accent-rgb': accentRgb,
    '--accent-hot-rgb': accentHotRgb,
    '--on-accent': lightAccent ? '#09090b' : '#ffffff',
    '--on-accent-muted': lightAccent ? 'rgba(9, 9, 11, 0.65)' : 'rgba(255, 255, 255, 0.7)',
    '--line': lightBg ? 'rgba(0, 0, 0, 0.1)' : `rgba(${inkRgb}, 0.12)`,
    '--line-red': `rgba(${accentHotRgb}, 0.36)`,
  } as CSSProperties;
}

export type SiteLayout = {
  order: SectionId[];
  hidden: SectionId[];
};

export type SiteText = {
  heroEyebrow: string;
  heroFirst: string;
  heroLast: string;
  tagline: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroCtaPress: string;
  aboutHeading: string;
  quote: string;
  bioShort: string;
  bioFull: string;
  bioCaption: string;
  about1: string;
  about2: string;
  about3: string;
  musicHeading: string;
  instrumentsHeading: string;
  instrumentsIntro: string;
  identityHeading: string;
  pressHeading: string;
  connectHeading: string;
  contactHeading: string;
  footerNote: string;
};

export type SiteImages = {
  heroSlide1: string;
  heroSlide2: string;
  heroSlide3: string;
  heroSlide4: string;
  heroVocals: string;
  heroKeys: string;
  heroDrums: string;
  coverEchoes: string;
  coverHarrowing: string;
  coverWordsOnPaper: string;
  pressPhoto: string;
};

export type HeroMotionStyle = 'ken-burns' | 'zoom-pulse' | 'pan-drift' | 'none';

export type HeroMotion = {
  style: HeroMotionStyle;
  zoomAmount: number;
  panAmount: number;
  cycleSec: number;
  slideIntervalSec: number;
};

export const DEFAULT_HERO_MOTION: HeroMotion = {
  style: 'ken-burns',
  zoomAmount: 7,
  panAmount: 14,
  cycleSec: 10,
  slideIntervalSec: 5.5,
};

export type SiteContact = {
  managerName: string;
  phone: string;
  email: string;
};

export type SiteLinks = {
  spotify: string;
  appleMusic: string;
  youtube: string;
  instagram: string;
  facebook: string;
  linktree: string;
};

export type SiteSeo = {
  homeTitle: string;
  homeDescription: string;
  pressKitTitle: string;
  pressKitDescription: string;
  photosTitle: string;
  photosDescription: string;
  keywords: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  indexNowEnabled: boolean;
  refreshIntervalHours: number;
};

export const DEFAULT_SEO: SiteSeo = {
  homeTitle: 'Shaan Belchada | Indian Alternative Metal Singer-Songwriter',
  homeDescription:
    'Official site of Shaan Belchada — Bengaluru alternative metal singer-songwriter, 20+ multi-instrumentalist & IFP winner. Words on a Paper arrives Jan 2027.',
  pressKitTitle: 'Electronic Press Kit (EPK) & Bookings',
  pressKitDescription:
    'Official Shaan Belchada EPK for press, festivals & bookings — approved biographies, discography, high-res press photos, official logos & management contact.',
  photosTitle: 'Official Photos & High-Res Gallery',
  photosDescription:
    'Download 34 high-resolution studio, stage & portrait photos of Shaan Belchada across eight-string guitar, drums, piano, bass, vocals & violin.',
  keywords:
    'Shaan Belchada, alternative metal India, progressive metal India, Indian metal musician, Bengaluru singer-songwriter, multi-instrumentalist India, Words on a Paper album, Merchant Records, Monster Inside IFP Track of the Year, Echoes of the Undiscovered Earth, The Harrowing EP, eight-string guitar metal, jazz piano metal',
  googleSiteVerification: '',
  bingSiteVerification: '',
  indexNowEnabled: true,
  refreshIntervalHours: 6,
};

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

export type EditableRelease = Release;

export type ImageFrame = {
  posX: number;
  posY: number;
  zoom: number;
  fit: 'cover' | 'contain';
};

export const DEFAULT_FRAME: ImageFrame = {
  posX: 50,
  posY: 20,
  zoom: 1,
  fit: 'cover',
};

export type PhotoItem = {
  id: string;
  url: string;
  caption?: string;
  frame?: ImageFrame;
};

export type PhotoCategory = {
  id: string;
  title: string;
  description?: string;
  photos: PhotoItem[];
};

export type Overrides = {
  theme?: Partial<SiteTheme>;
  heroMotion?: Partial<HeroMotion>;
  layout?: Partial<SiteLayout>;
  text?: Partial<SiteText>;
  images?: Partial<SiteImages>;
  imageFrames?: Partial<Record<keyof SiteImages, ImageFrame>>;
  releases?: EditableRelease[];
  photoCategories?: PhotoCategory[];
  reels?: string[];
  contact?: Partial<SiteContact>;
  links?: Partial<SiteLinks>;
  seo?: Partial<SiteSeo>;
  updatedAt?: string;
};

export type SiteContent = {
  theme: SiteTheme;
  heroMotion: HeroMotion;
  layout: SiteLayout;
  text: SiteText;
  images: SiteImages;
  imageFrames: Partial<Record<keyof SiteImages, ImageFrame>>;
  releases: EditableRelease[];
  photoCategories: PhotoCategory[];
  reels: string[];
  contact: SiteContact;
  links: SiteLinks;
  seo: SiteSeo;
  updatedAt: string | null;
};

export const LINK_FIELDS: { key: keyof SiteLinks; label: string; placeholder: string }[] = [
  { key: 'spotify', label: 'Spotify', placeholder: 'https://open.spotify.com/artist/…' },
  { key: 'appleMusic', label: 'Apple Music', placeholder: 'https://music.apple.com/…' },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://www.youtube.com/@…' },
  { key: 'instagram', label: 'Instagram', placeholder: 'https://www.instagram.com/…' },
  { key: 'facebook', label: 'Facebook', placeholder: 'https://www.facebook.com/…' },
  { key: 'linktree', label: 'Linktree', placeholder: 'https://linktr.ee/…' },
];

export const IMAGE_SLOTS: { key: keyof SiteImages; label: string; hint: string }[] = [
  { key: 'heroSlide1', label: 'Hero Slide 1 — Silhouette', hint: 'Wide hero backdrop (Slide 1)' },
  { key: 'heroSlide2', label: 'Hero Slide 2 — Eight-String', hint: 'Wide hero backdrop (Slide 2)' },
  { key: 'heroSlide3', label: 'Hero Slide 3 — Drums', hint: 'Wide hero backdrop (Slide 3)' },
  { key: 'heroSlide4', label: 'Hero Slide 4 — Bass', hint: 'Wide hero backdrop (Slide 4)' },
  { key: 'coverEchoes', label: 'Cover — Echoes of the Undiscovered Earth', hint: 'Square album art' },
  { key: 'coverHarrowing', label: 'Cover — The Harrowing', hint: 'Square EP art' },
  { key: 'coverWordsOnPaper', label: 'Cover — Words on a Paper', hint: 'Square album art' },
  { key: 'pressPhoto', label: 'Press photo', hint: 'Primary photo journalists download' },
];
