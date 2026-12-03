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
};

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
  heroVocals: string;
  heroKeys: string;
  heroDrums: string;
  coverEchoes: string;
  coverHarrowing: string;
  coverWordsOnPaper: string;
  pressPhoto: string;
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
  layout?: Partial<SiteLayout>;
  text?: Partial<SiteText>;
  images?: Partial<SiteImages>;
  imageFrames?: Partial<Record<keyof SiteImages, ImageFrame>>;
  releases?: EditableRelease[];
  photoCategories?: PhotoCategory[];
  reels?: string[];
  contact?: Partial<SiteContact>;
  links?: Partial<SiteLinks>;
  updatedAt?: string;
};

export type SiteContent = {
  theme: SiteTheme;
  layout: SiteLayout;
  text: SiteText;
  images: SiteImages;
  imageFrames: Partial<Record<keyof SiteImages, ImageFrame>>;
  releases: EditableRelease[];
  photoCategories: PhotoCategory[];
  reels: string[];
  contact: SiteContact;
  links: SiteLinks;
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
  { key: 'heroVocals', label: 'Hero — Vocals panel', hint: 'Tall crop, face in the top third' },
  { key: 'heroKeys', label: 'Hero — Piano panel', hint: 'Tall crop, face in the top third' },
  { key: 'heroDrums', label: 'Hero — Drums panel', hint: 'Tall crop, face in the top third' },
  { key: 'coverEchoes', label: 'Cover — Echoes of the Undiscovered Earth', hint: 'Square album art' },
  { key: 'coverHarrowing', label: 'Cover — The Harrowing', hint: 'Square EP art' },
  { key: 'coverWordsOnPaper', label: 'Cover — Words on a Paper', hint: 'Square album art (optional)' },
  { key: 'pressPhoto', label: 'Press photo', hint: 'Primary photo journalists download' },
];
