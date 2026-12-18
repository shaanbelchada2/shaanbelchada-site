/**
 * ============================================================================
 *  SHAAN BELCHADA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 *  Everything editable about the site lives here. To update the site,
 *  change a value below and redeploy (Vercel rebuilds automatically).
 *
 *  MOST-COMMON EDITS (age / year sensitive):
 *    - artist.age                → bump on birthday
 *    - artist.pressKitYear       → e.g. "2026–2027"
 *    - releases[].year / status  → when a record drops
 *    - instagram.reels[]         → paste up to 6 reel URLs (inline embeds)
 * ============================================================================
 */

export const site = {
  name: 'Shaan Belchada',
  domain: 'shaanbelchada.com',
  url: 'https://shaanbelchada.com',
  // Stable host used for absolute asset URLs (OG image) so social previews work
  // before AND after the custom domain is connected. Update to the custom
  // domain once shaanbelchada.com is live if desired (optional — vercel.app persists).
  shareBase: 'https://shaanbelchada.com',
  tagline:
    'Smooth vocals, jazz-inflected piano, and crushing eight-string riffs — redefining the alternative metal sound pouring out of India.',
  description:
    'Official website of Shaan Belchada — singer-songwriter, IFP award-winning composer, producer and multi-instrumentalist redefining the alternative metal scene in India with smooth vocals, jazz piano voicings and heavy eight-string guitar arrangements. Watch out for his upcoming concept album Words on a Paper, releasing January 2027 via Merchant Records.',
};

export const artist = {
  fullName: 'Shaan Belchada',
  age: 14, // ← update on birthday
  pressKitYear: '2026–2027', // ← update each cycle
  city: 'Bengaluru, India',
  cityShort: 'Bengaluru',
  label: 'Merchant Records',
  roles: ['Singer-Songwriter', 'Award-Winning Composer', 'Producer', 'Multi-Instrumentalist'],
  genres: ['Alternative Metal', 'Progressive Metal', 'Jazz', 'Alternative Rock'],
  instrumentsCount: '20+',
  yearsPlaying: 11,
  startedAge: 3,
  accolades: [
    'National solo-instrumentalist champion',
    'IFP Festival Winner — Track of the Year (Rock) for "Monster Inside"',
  ],
};

/** Headline stats shown on the hero + press-kit cover. */
export const stats = [
  { n: '20+', l: 'Instruments' },
  { n: '11', l: 'Years Playing' },
  { n: '3', l: 'Albums & EPs' },
  { n: '#1', l: 'National Solo Champion' },
  { n: 'IFP', l: 'Award-Winning Composer' },
];

/** All outbound links in one place. */
export const links = {
  spotify: 'https://open.spotify.com/artist/7kxoDGJDPGkzY9UARliB0R',
  appleMusic: 'https://music.apple.com/in/artist/shaan-belchada/1824775401',
  youtube: 'https://www.youtube.com/@ShaanBelchada',
  instagram: 'https://www.instagram.com/shaanbelchada.official/',
  facebook: 'https://www.facebook.com/shaanbelchada.official',
  linktree: 'https://linktr.ee/ShaanBelchada',
};

/** Manager / contact — official @shaanbelchada.com addresses. */
export const contact = {
  managerName: 'Sonal',
  managerRole: 'Artist Manager',
  phone: '+91 97426 27776',
  phoneHref: 'tel:+919742627776',
  email: 'management@shaanbelchada.com',
  bookingsEmail: 'bookings@shaanbelchada.com',
  generalEmail: 'contact@shaanbelchada.com',
  instagramDm: '@shaanbelchada.official',
  scope: 'Bookings · Press · Collaborations · Licensing',
};

/** YouTube channel — the Videos section pulls this channel's feed live. */
export const youtube = {
  handle: '@ShaanBelchada',
  channelId: 'UC4chuccCzMyvJhVg93zgY8w',
  channelUrl: 'https://www.youtube.com/@ShaanBelchada',
};

/** Award-winning single spotlighted for immediate streaming on the site. */
export const awardTrack = {
  title: 'Monster Inside',
  award: 'Track of the Year · Rock Category',
  festival: 'IFP Festival (India Film Project)',
  spotifyUrl: 'https://open.spotify.com/track/1PZzY2MZS7SMh6U7UTdw9h',
  spotifyTrackId: '1PZzY2MZS7SMh6U7UTdw9h',
  desc: 'Winner of Track of the Year in the Rock category at the IFP (India Film Project) festival — Asia’s largest creativity and culture festival. Written, performed and produced by Shaan.',
};

export type Release = {
  title: string;
  slug: string;
  kind: string; // "Debut Album", "Piano Solo EP", "Second Album"
  year: string;
  date: string; // human readable
  status: 'out' | 'coming';
  trackCount?: number;
  cover?: string; // /images/...  (omit for upcoming)
  desc: string;
  tracks?: string[];
  spotify?: string;
  spotifyEmbed?: string; // album embed id
  badge?: string;
};

export const releases: Release[] = [
  {
    title: 'Echoes of the Undiscovered Earth',
    slug: 'echoes-of-the-undiscovered-earth',
    kind: 'Debut Album',
    year: '2025',
    date: 'July 2025',
    status: 'out',
    trackCount: 7,
    cover: '/images/cover-echoes.jpg',
    desc: 'A bold instrumental debut — cinematic, emotionally vast and technically uncompromising. Every note written, composed and performed by Shaan.',
    tracks: [
      'Rage of the Storm',
      'Slow Roads to Somewhere',
      'Funky Visions',
      '3am',
      'Ashes of the Colossus',
      'Acid Breakdown',
      'Fractured Orbit',
    ],
    spotify: 'https://open.spotify.com/album/5D5aIfmEcZxR6HYvujWNBU',
    spotifyEmbed: '5D5aIfmEcZxR6HYvujWNBU',
  },
  {
    title: 'The Harrowing',
    slug: 'the-harrowing',
    kind: 'Piano Solo EP',
    year: '2025',
    date: 'October 2025',
    status: 'out',
    trackCount: 5,
    cover: '/images/cover-harrowing.jpg',
    badge: 'Piano Solo',
    desc: 'A solo-piano EP — intimate, unadorned and deeply expressive. Shaan alone at the keys: no filters, no features, pure emotion.',
    tracks: ['Joy of Peace', 'The Harrowing', 'Try to Keep It', 'How Could You', 'Anguish of Conflict'],
    spotify: 'https://open.spotify.com/album/7ctEg7bWlJ1idF6YN9Ptqa',
    spotifyEmbed: '7ctEg7bWlJ1idF6YN9Ptqa',
  },
  {
    title: 'Words on a Paper',
    slug: 'words-on-a-paper',
    kind: 'Concept Album · Merchant Records',
    year: '2027',
    date: 'January 2027',
    status: 'coming',
    cover: '/images/cover-words-on-a-paper.jpg',
    badge: 'Singer-Songwriter Debut · Jan 2027',
    desc: 'Arriving in January 2027 under Merchant Records, Words on a Paper marks Shaan’s debut album as a singer-songwriter — and his official singing debut on record. Following two purely instrumental releases, he steps to the microphone for the first time on an ambitious concept album that pairs smooth, expressive lead vocals and original lyrics with jazz-inflected piano passages and crushing eight-string guitar arrangements — every part written, sung, performed and produced entirely by Shaan.',
  },
];

/** The 8 instrument tiles. `tip` shows on hover / spotlight. */
export const instruments = [
  { idx: 'Where it began', name: 'Drums', sub: 'Since age 3', hot: true, tip: 'His first and forever instrument — sat down at the kit at age 3 and built the rhythmic engine behind his heavy arrangements.' },
  { idx: '02', name: 'Piano & Keys', sub: 'Classical & Jazz Voicings', tip: 'Where his jazz sensibility shines — rich chord extensions and expressive piano passages woven straight into heavy metal arrangements.' },
  { idx: '03', name: 'Eight-String Guitar', sub: 'Heavy 8-String Riffs', tip: 'Unapologetically heavy eight-string guitar arrangements, low-tuned riffs, and soaring leads that anchor his modern metal sound.' },
  { idx: '04', name: 'Bass', sub: '5-string low end', tip: 'Five-string low-end weight locked tightly to complex drum grooves and extended-range guitar riffs.' },
  { idx: '05', name: 'Violin & Strings', sub: 'Bowed & cinematic', tip: 'Expressive bowed melodies and layered string textures adding cinematic scale to his concept writing.' },
  { idx: '06', name: 'Vocals', sub: 'Smooth & Soaring', tip: 'Smooth, emotive vocals gliding across heavy metal arrangements — bringing striking melodic clarity to crushing instrumentation.' },
  { idx: '07', name: 'Synthesizers', sub: 'Sound design', tip: 'Atmospheric sound design and dark textures shaping the world of his upcoming concept album.' },
  { idx: 'The rest', name: '& 14 more', sub: 'Producer · Multi-instrumentalist', hot: true, tip: 'Writes, performs and produces every layer himself across more than twenty instruments.' },
];

/** The three-pillar artistic identity. */
export const pillars = [
  { n: 'I.', t: 'Alternative Metal', s: 'the weight', p: 'Staying true to heavy metal — crushing eight-string guitar arrangements balanced with smooth, commanding vocals that redefine the sound pouring out of India.' },
  { n: 'II.', t: 'Jazz Piano', s: 'the harmony', p: 'Sophisticated jazz elements heard directly in his piano playing — lush voicings and unexpected harmonic turns inside heavy arrangements.' },
  { n: 'III.', t: 'Concept Vision', s: 'the narrative', p: 'Cinematic world-building and progressive precision culminating in Words on a Paper — a boldly creative concept album arriving January 2027 via Merchant Records.' },
];

export const genreTags = [
  { t: 'Alternative Metal', hot: true },
  { t: 'Progressive Metal', hot: true },
  { t: 'Jazz Piano Elements', hot: true },
  { t: '8-String Heavy Guitar' },
  { t: 'Concept Album' },
  { t: 'Merchant Records' },
  { t: 'Western Classical' },
  { t: 'Hindustani Classical' },
];

/** Approved, copy-paste press bios. */
export const bios = {
  short:
    'Shaan Belchada is a Bengaluru-based singer-songwriter, IFP award-winning composer and multi-instrumentalist redefining the alternative metal scene pouring out of India — blending smooth vocals, jazz-inflected piano and heavy eight-string guitar arrangements ahead of his upcoming concept album Words on a Paper, releasing in January 2027 under Merchant Records.',
  full:
    'Shaan Belchada is a singer-songwriter, award-winning composer, producer and multi-instrumentalist from Bengaluru who is redefining the alternative and progressive metal scene pouring out of India. Having started music behind a drum kit at the age of three — and now at 14 years old commanding more than twenty instruments — Shaan stays uncompromisingly heavy with crushing eight-string guitar arrangements while weaving smooth, expressive vocals and rich jazz piano voicings straight into modern metal songcraft. Both a national solo-instrumentalist champion and winner of Track of the Year in the Rock category at the IFP (India Film Project) festival for his original composition “Monster Inside”, he writes, performs and produces every part of his music himself. Following his debut album Echoes of the Undiscovered Earth and solo-piano EP The Harrowing (2025), his upcoming concept album Words on a Paper releases in January 2027 under Merchant Records — cementing him as one of the standout artists to watch out of India.',
  caption:
    'Shaan Belchada — redefining the alternative metal scene in India with smooth vocals, jazz piano elements & heavy 8-string guitar arrangements. IFP Festival Track of the Year (Rock) winner for “Monster Inside” · Upcoming concept album Words on a Paper arriving January 2027 via Merchant Records.',
};

/** Official Logo & Monogram media pack (ZIP + 4 transparent 500×500 PNGs). */
export const LOGO_PACK_ZIP = '/press/Shaan-Belchada-Logo-Pack.zip';

export type LogoPackVariant = {
  name: string;
  file: string;
  swatch: 'dark' | 'light';
  spec: string;
};

export const logoPackVariants: LogoPackVariant[] = [
  {
    name: 'Full Logo — White',
    file: '/press/logos/Shaan-Belchada-Logo-White.png',
    swatch: 'dark',
    spec: 'Dark backgrounds · 500 × 500 PNG',
  },
  {
    name: 'Full Logo — Black',
    file: '/press/logos/Shaan-Belchada-Logo-Black.png',
    swatch: 'light',
    spec: 'Light backgrounds · 500 × 500 PNG',
  },
  {
    name: 'SB Monogram — White',
    file: '/press/logos/SB-Monogram-White.png',
    swatch: 'dark',
    spec: 'Dark backgrounds · 500 × 500 PNG',
  },
  {
    name: 'SB Monogram — Black',
    file: '/press/logos/SB-Monogram-Black.png',
    swatch: 'light',
    spec: 'Light backgrounds · 500 × 500 PNG',
  },
];

export type PressAsset = {
  name: string;
  file: string;
  spec: string;
  note: string;
  isLogoPack?: boolean;
  hideOnHome?: boolean;
};

/** Downloadable / linked press assets (only exposed in the Press Kit sections). */
export const pressAssets: PressAsset[] = [
  { name: 'Official Press Portrait', file: '/images/gallery/mr-solo-03.jpg', spec: 'High-Res · JPG', note: 'Primary press portrait. Credit “Shaan Belchada”.' },
  { name: 'Stage Silhouette Photo', file: '/images/shoot/hero-1.jpg', spec: '2880px · JPG', note: 'Wide editorial hero photo.', hideOnHome: true },
  { name: 'Official Logos & Monograms', file: LOGO_PACK_ZIP, spec: '4 Variants · ZIP Pack', note: 'Full logo & SB monogram in white and black (transparent PNGs).', isLogoPack: true },
  { name: 'Full Press Kit (PDF)', file: '/press/Shaan-Belchada-Press-Kit.pdf', spec: 'PDF · print-ready', note: 'Complete 2026 EPK document.' },
];

/**
 * INSTAGRAM — curated grid.
 * No Instagram Graph API credentials are configured, so this renders a curated
 * grid that links to real posts. To wire it up:
 *   1. Open a post/reel on instagram.com, copy its URL (…/reel/ABC123/ or …/p/ABC123/).
 *   2. Paste it as `permalink` below. Optionally add a `caption`.
 *   3. (Optional) drop a square thumbnail in /public/images/ig/ and set `thumb`.
 * Until real URLs are added, cards link to the main profile (graceful fallback).
 * If Graph API creds later become available, swap this array for a live fetch.
 */
export const instagram = {
  handle: '@shaanbelchada.official',
  profile: links.instagram,
  /**
   * Inline, playable reel embeds. Paste full post/reel URLs here, e.g.
   *   'https://www.instagram.com/reel/ABC123xyz/'
   * Each becomes an official Instagram embed (plays inline). While this list
   * is empty the section shows the live profile embed (real feed, inline).
   */
  reels: [] as string[],
};

/** Section anchors & subpages used by the nav. */
export const nav = [
  { href: '#about', label: 'About' },
  { href: '#music', label: 'Music' },
  { href: '#videos', label: 'Videos' },
  { href: '/photos', label: 'Photos' },
  { href: '#press', label: 'Press Kit' },
  { href: '#contact', label: 'Contact' },
];
