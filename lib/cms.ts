/**
 * Runtime CMS — team-editable content stored in Vercel Blob.
 *
 * The team edits text / uploads images at /admin; every save writes a new
 * versioned JSON snapshot (content/overrides-<ts>.json) and revalidates the
 * pages. The site merges the newest snapshot over the code defaults in
 * lib/content.ts, so the site always works even with zero overrides
 * (or if Blob is unreachable).
 */
import { list } from '@vercel/blob';
import { site, bios, contact as contactDefaults, instagram, links as linkDefaults } from './content';

export type SiteText = {
  tagline: string;
  quote: string;
  bioShort: string;
  bioFull: string;
  bioCaption: string;
  /** Optional plain-text About paragraphs; empty = use the built-in rich version. */
  about1: string;
  about2: string;
  about3: string;
};

export type SiteImages = {
  heroVocals: string;
  heroKeys: string;
  heroDrums: string;
  coverEchoes: string;
  coverHarrowing: string;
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

export type Overrides = {
  text?: Partial<SiteText>;
  images?: Partial<SiteImages>;
  reels?: string[];
  contact?: Partial<SiteContact>;
  links?: Partial<SiteLinks>;
  updatedAt?: string;
};

export type SiteContent = {
  text: SiteText;
  images: SiteImages;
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
  { key: 'pressPhoto', label: 'Press photo', hint: 'Primary photo journalists download' },
];

const DEFAULTS: SiteContent = {
  text: {
    tagline: site.tagline,
    quote: 'At thirteen, he plays more than twenty instruments, writes his own songs, and sounds like no one else.',
    bioShort: bios.short,
    bioFull: bios.full,
    bioCaption: bios.caption,
    about1: '',
    about2: '',
    about3: '',
  },
  images: {
    heroVocals: '/images/hero-vocals.jpg',
    heroKeys: '/images/hero-keys.jpg',
    heroDrums: '/images/hero-drums.jpg',
    coverEchoes: '/images/cover-echoes.jpg',
    coverHarrowing: '/images/cover-harrowing.jpg',
    pressPhoto: '/press/shaan-belchada-press-photo.png',
  },
  reels: instagram.reels,
  contact: {
    managerName: contactDefaults.managerName,
    phone: contactDefaults.phone,
    email: contactDefaults.email,
  },
  links: { ...linkDefaults },
  updatedAt: null,
};

export async function getOverrides(): Promise<Overrides> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return {};
  try {
    const { blobs } = await list({ prefix: 'content/overrides-', limit: 1000 });
    if (blobs.length === 0) return {};
    const newest = [...blobs].sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    )[0];
    const res = await fetch(newest.url, { cache: 'no-store' });
    if (!res.ok) return {};
    return (await res.json()) as Overrides;
  } catch {
    return {};
  }
}

function cleanStrings<T extends Record<string, unknown>>(obj: Partial<T> | undefined): Partial<T> {
  if (!obj) return {};
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string' && v.trim() !== '') out[k] = v;
  }
  return out as Partial<T>;
}

/** Merged content: code defaults ← newest team overrides. */
export async function getContent(): Promise<SiteContent> {
  const o = await getOverrides();
  return {
    text: { ...DEFAULTS.text, ...cleanStrings<SiteText>(o.text),
      // about paragraphs may legitimately be cleared back to '' (use rich default)
      about1: o.text?.about1 ?? DEFAULTS.text.about1,
      about2: o.text?.about2 ?? DEFAULTS.text.about2,
      about3: o.text?.about3 ?? DEFAULTS.text.about3,
    },
    images: { ...DEFAULTS.images, ...cleanStrings<SiteImages>(o.images) },
    reels: Array.isArray(o.reels) ? o.reels.filter((r) => typeof r === 'string' && r.includes('instagram.com')) : DEFAULTS.reels,
    contact: { ...DEFAULTS.contact, ...cleanStrings<SiteContact>(o.contact) },
    links: { ...DEFAULTS.links, ...cleanStrings<SiteLinks>(o.links) },
    updatedAt: o.updatedAt ?? null,
  };
}
