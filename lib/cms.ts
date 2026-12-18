/**
 * Runtime CMS — team-editable content & Shopify-style theme/layout customizer.
 *
 * Writes to Vercel Blob in production (when BLOB_READ_WRITE_TOKEN is set),
 * and falls back to `.local-cms.json` on disk for local developer preview.
 */
import { list, put } from '@vercel/blob';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import {
  site,
  bios,
  contact as contactDefaults,
  instagram,
  links as linkDefaults,
  releases as releaseDefaults,
} from './content';
import {
  ALL_SECTIONS,
  DEFAULT_HERO_MOTION,
  DEFAULT_SEO,
  THEME_PRESETS,
  type HeroMotionStyle,
  type Overrides,
  type SectionId,
  type SiteContact,
  type SiteContent,
  type SiteImages,
  type SiteLinks,
  type SiteText,
  type SiteTheme,
} from './cmsTypes';

export * from './cmsTypes';

const LOCAL_CMS_PATH = path.join(process.cwd(), '.local-cms.json');

const DEFAULTS: SiteContent = {
  theme: {
    preset: 'obsidian',
    ...THEME_PRESETS.obsidian,
  },
  heroMotion: {
    ...DEFAULT_HERO_MOTION,
  },
  layout: {
    order: ['about', 'music', 'videos', 'instruments', 'identity', 'press', 'instagram', 'connect', 'contact'],
    hidden: [],
  },
  text: {
    heroEyebrow: 'Bengaluru, India · Redefining Alternative Metal',
    heroFirst: 'Shaan',
    heroLast: 'Belchada',
    tagline: site.tagline,
    heroCtaPrimary: 'Stream on Spotify',
    heroCtaSecondary: 'Watch',
    heroCtaPress: 'Press Kit',
    aboutHeading: 'One artist. Twenty instruments. Zero compromises.',
    quote:
      'Smooth vocals gliding over heavy eight-string guitar arrangements and jazz-inflected piano — redefining the alternative metal sound pouring out of India.',
    bioShort: bios.short,
    bioFull: bios.full,
    bioCaption: bios.caption,
    about1: '',
    about2: '',
    about3: '',
    musicHeading: 'The music so far',
    instrumentsHeading: 'One player, twenty voices',
    instrumentsIntro:
      'Commanding over twenty instruments, Shaan builds every arrangement himself — pairing unapologetically heavy eight-string guitar riffs with jazz-inflected piano voicings and smooth, expressive vocals.',
    identityHeading: 'Three pillars. One voice.',
    pressHeading: 'Everything you need, ready to run',
    connectHeading: 'Follow the music',
    contactHeading: 'Bookings, press & collaborations',
    footerNote: 'Official Website & Electronic Press Kit · Bengaluru, India',
  },
  images: {
    heroSlide1: '/images/shoot/hero-1.jpg',
    heroSlide2: '/images/shoot/hero-2.jpg',
    heroSlide3: '/images/shoot/hero-3.jpg',
    heroSlide4: '/images/shoot/hero-4.jpg',
    heroVocals: '/images/hero-vocals.jpg',
    heroKeys: '/images/hero-keys.jpg',
    heroDrums: '/images/hero-drums.jpg',
    coverEchoes: '/images/cover-echoes.jpg',
    coverHarrowing: '/images/cover-harrowing.jpg',
    coverWordsOnPaper: '/images/cover-words-on-a-paper.jpg',
    pressPhoto: '/press/shaan-belchada-press-photo.png',
  },
  imageFrames: {},
  releases: releaseDefaults,
  photoCategories: [
    {
      id: 'solo',
      title: 'Solo & Portraits',
      description: 'Official artist portraits and stage silhouettes.',
      photos: [
        { id: 'sl-1', url: '/images/gallery/mv-stage-silhouette.jpg', caption: 'Stage Silhouette' },
        { id: 'sl-2', url: '/images/gallery/mr-solo-01.jpg', caption: 'Portrait I' },
        { id: 'sl-3', url: '/images/gallery/mr-solo-02.jpg', caption: 'Portrait II' },
        { id: 'sl-4', url: '/images/gallery/mr-solo-03.jpg', caption: 'Portrait III' },
        { id: 'sl-5', url: '/images/gallery/mr-solo-04.jpg', caption: 'Portrait IV' },
        { id: 'sl-6', url: '/images/gallery/mr-solo-05.jpg', caption: 'Portrait V' },
        { id: 'sl-7', url: '/images/gallery/mr-solo-06.jpg', caption: 'Portrait VI' },
        { id: 'sl-8', url: '/images/gallery/mr-solo-07.jpg', caption: 'Portrait VII' },
      ],
    },
    {
      id: 'drums',
      title: 'Drums',
      description: 'Behind the kit — music video and studio sessions.',
      photos: [
        { id: 'dr-1', url: '/images/gallery/mv-drums-backlit.jpg', caption: 'Drums — Backlit Stage' },
        { id: 'dr-2', url: '/images/gallery/mv-drums-amber.jpg', caption: 'Drums — Amber Silhouette' },
        { id: 'dr-3', url: '/images/gallery/mv-drums-mono.jpg', caption: 'Drums — Monochrome' },
      ],
    },
    {
      id: 'guitar',
      title: 'Eight-String Guitar',
      description: 'Extended-range eight-string guitar — music video and studio.',
      photos: [
        { id: 'gt-1', url: '/images/gallery/mv-eight-string-halo.jpg', caption: 'Eight-String — Backlit Stage' },
        { id: 'gt-2', url: '/images/gallery/mv-eight-string-portal.jpg', caption: 'Eight-String — Stage Portal' },
        { id: 'gt-3', url: '/images/gallery/mv-eight-string-amber.jpg', caption: 'Eight-String — Amber Light' },
        { id: 'gt-4', url: '/images/gallery/mv-eight-string-session.jpg', caption: 'Eight-String — Motion' },
        { id: 'gt-5', url: '/images/gallery/mr-eight-string-01.jpg', caption: 'Eight-String — Studio I' },
        { id: 'gt-6', url: '/images/gallery/mr-eight-string-02.jpg', caption: 'Eight-String — Studio II' },
        { id: 'gt-7', url: '/images/gallery/mr-eight-string-03.jpg', caption: 'Eight-String — Studio III' },
        { id: 'gt-8', url: '/images/gallery/mr-eight-string-04.jpg', caption: 'Eight-String — Studio IV' },
        { id: 'gt-9', url: '/images/gallery/mr-eight-string-05.jpg', caption: 'Eight-String — Studio V' },
      ],
    },
    {
      id: 'bass',
      title: 'Bass',
      description: 'Five-string bass — music video silhouette and studio.',
      photos: [
        { id: 'bs-1', url: '/images/gallery/mv-bass-silhouette.jpg', caption: 'Bass — Stage Silhouette' },
        { id: 'bs-2', url: '/images/gallery/mr-bass-01.jpg', caption: 'Bass — Studio I' },
        { id: 'bs-3', url: '/images/gallery/mr-bass-02.jpg', caption: 'Bass — Studio II' },
        { id: 'bs-4', url: '/images/gallery/mr-bass-03.jpg', caption: 'Bass — Studio III' },
      ],
    },
    {
      id: 'keys',
      title: 'Piano & Keys',
      description: 'Music video keys and Roland RD-88 EX studio sessions.',
      photos: [
        { id: 'ky-1', url: '/images/gallery/mv-piano-keys.jpg', caption: 'Piano & Keys — Music Video' },
        { id: 'ky-2', url: '/images/gallery/mr-keys-01.jpg', caption: 'Piano & Keys — Studio I' },
        { id: 'ky-3', url: '/images/gallery/mr-keys-02.jpg', caption: 'Piano & Keys — Studio II' },
        { id: 'ky-4', url: '/images/gallery/mr-keys-03.jpg', caption: 'Piano & Keys — Studio III' },
      ],
    },
    {
      id: 'vocals',
      title: 'Vocals',
      description: 'Lead vocal performance.',
      photos: [
        { id: 'vc-1', url: '/images/gallery/mr-vocals-01.jpg', caption: 'Vocals — Studio I' },
        { id: 'vc-2', url: '/images/gallery/mr-vocals-02.jpg', caption: 'Vocals — Studio II' },
        { id: 'vc-3', url: '/images/gallery/mr-vocals-03.jpg', caption: 'Vocals — Studio III' },
      ],
    },
    {
      id: 'violin',
      title: 'Violin',
      description: 'Bowed strings and solo performance.',
      photos: [
        { id: 'vl-1', url: '/images/gallery/mr-violin-01.jpg', caption: 'Violin — Studio I' },
        { id: 'vl-2', url: '/images/gallery/mr-violin-02.jpg', caption: 'Violin — Studio II' },
        { id: 'vl-3', url: '/images/gallery/mr-violin-03.jpg', caption: 'Violin — Studio III' },
      ],
    },
  ],
  reels: instagram.reels,
  contact: {
    managerName: contactDefaults.managerName,
    phone: contactDefaults.phone,
    email: contactDefaults.email,
  },
  links: { ...linkDefaults },
  seo: { ...DEFAULT_SEO },
  updatedAt: null,
};

export async function getOverrides(): Promise<Overrides> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const raw = await fs.readFile(LOCAL_CMS_PATH, 'utf8');
      return JSON.parse(raw) as Overrides;
    } catch {
      return {};
    }
  }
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

export async function saveOverrides(next: Overrides): Promise<void> {
  const payload = JSON.stringify(next, null, 2);
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    await fs.writeFile(LOCAL_CMS_PATH, payload, 'utf8');
    return;
  }
  await put(`content/overrides-${Date.now()}.json`, payload, {
    access: 'public',
    contentType: 'application/json',
  });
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
  const isLegacyBlob = !o.updatedAt || new Date(o.updatedAt).getTime() < Date.parse('2026-12-03T15:00:00Z');
  const textOverrides = isLegacyBlob ? undefined : o.text;
  const validOrder = Array.isArray(o.layout?.order)
    ? o.layout!.order.filter((id): id is SectionId => ALL_SECTIONS.some((s) => s.id === id))
    : [];
  const missingSections = ALL_SECTIONS.map((s) => s.id).filter((id) => !validOrder.includes(id));

  const validMotionStyles: HeroMotionStyle[] = ['ken-burns', 'zoom-pulse', 'pan-drift', 'none'];
  const hm = o.heroMotion;
  const clampNum = (val: unknown, min: number, max: number, fallback: number) =>
    typeof val === 'number' && Number.isFinite(val) ? Math.min(max, Math.max(min, val)) : fallback;

  return {
    theme: {
      ...DEFAULTS.theme,
      ...cleanStrings<SiteTheme>(o.theme),
      radius: o.theme?.radius === 'apple' || o.theme?.radius === 'sharp' ? o.theme.radius : DEFAULTS.theme.radius,
    },
    heroMotion: {
      style: hm?.style && validMotionStyles.includes(hm.style) ? hm.style : DEFAULTS.heroMotion.style,
      zoomAmount: clampNum(hm?.zoomAmount, 0, 25, DEFAULTS.heroMotion.zoomAmount),
      panAmount: clampNum(hm?.panAmount, 0, 50, DEFAULTS.heroMotion.panAmount),
      cycleSec: clampNum(hm?.cycleSec, 3, 30, DEFAULTS.heroMotion.cycleSec),
      slideIntervalSec: clampNum(hm?.slideIntervalSec, 2.5, 20, DEFAULTS.heroMotion.slideIntervalSec),
    },
    layout: {
      order: (() => {
        if (!validOrder.length) return DEFAULTS.layout.order;
        const joined = validOrder.join(',');
        if (joined === 'about,music,videos,instruments,identity,instagram,press,connect,contact') {
          return DEFAULTS.layout.order;
        }
        return [...validOrder, ...missingSections];
      })(),
      hidden: Array.isArray(o.layout?.hidden)
        ? o.layout!.hidden.filter((id): id is SectionId => ALL_SECTIONS.some((s) => s.id === id))
        : DEFAULTS.layout.hidden,
    },
    text: {
      ...DEFAULTS.text,
      ...cleanStrings<SiteText>(textOverrides),
      about1: textOverrides?.about1 ?? DEFAULTS.text.about1,
      about2: textOverrides?.about2 ?? DEFAULTS.text.about2,
      about3: textOverrides?.about3 ?? DEFAULTS.text.about3,
    },
    images: {
      ...DEFAULTS.images,
      ...cleanStrings<SiteImages>(o.images),
    },
    imageFrames: o.imageFrames ?? {},
    releases: (() => {
      if (!Array.isArray(o.releases) || o.releases.length === 0) return DEFAULTS.releases;
      const defaultWop = DEFAULTS.releases.find((r) => r.slug === 'words-on-a-paper');
      const isPreVocalDebutCopy = !o.updatedAt || new Date(o.updatedAt).getTime() < Date.parse('2026-12-04T15:30:00Z');
      return o.releases.map((r) => {
        if (r.slug !== 'words-on-a-paper' || !defaultWop) return r;
        return {
          ...r,
          cover: r.cover || defaultWop.cover,
          ...(isPreVocalDebutCopy
            ? { kind: defaultWop.kind, badge: defaultWop.badge, desc: defaultWop.desc }
            : {}),
        };
      });
    })(),
    photoCategories: (() => {
      if (!Array.isArray(o.photoCategories)) return DEFAULTS.photoCategories;
      const legacyOrder = 'drums,guitar,bass,keys,vocals,violin,solo';
      if (o.photoCategories.map((c) => c.id).join(',') === legacyOrder) {
        const preferred = ['solo', 'drums', 'guitar', 'bass', 'keys', 'vocals', 'violin'];
        const byId = new Map(o.photoCategories.map((c) => [c.id, c]));
        return preferred.map((id) => byId.get(id)!).filter(Boolean);
      }
      return o.photoCategories;
    })(),
    reels: Array.isArray(o.reels) ? o.reels.filter((r) => typeof r === 'string' && r.includes('instagram.com')) : DEFAULTS.reels,
    contact: (() => {
      const merged = { ...DEFAULTS.contact, ...cleanStrings<SiteContact>(o.contact) };
      if (merged.email === 'sonal.belchada@gmail.com') {
        merged.email = DEFAULTS.contact.email;
      }
      return merged;
    })(),
    links: { ...DEFAULTS.links, ...cleanStrings<SiteLinks>(o.links) },
    seo: {
      ...DEFAULTS.seo,
      ...(cleanStrings(o.seo as Record<string, unknown> | undefined) as Partial<typeof DEFAULTS.seo>),
      googleSiteVerification:
        typeof o.seo?.googleSiteVerification === 'string'
          ? o.seo.googleSiteVerification.trim()
          : DEFAULTS.seo.googleSiteVerification,
      bingSiteVerification:
        typeof o.seo?.bingSiteVerification === 'string'
          ? o.seo.bingSiteVerification.trim()
          : DEFAULTS.seo.bingSiteVerification,
      indexNowEnabled:
        typeof o.seo?.indexNowEnabled === 'boolean' ? o.seo.indexNowEnabled : DEFAULTS.seo.indexNowEnabled,
      refreshIntervalHours: clampNum(o.seo?.refreshIntervalHours, 1, 168, DEFAULTS.seo.refreshIntervalHours),
    },
    updatedAt: o.updatedAt ?? null,
  };
}
