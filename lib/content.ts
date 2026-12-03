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
  tagline: 'Every lyric. Every riff. Every beat. One artist.',
  description:
    'Official website of Shaan Belchada — a 14-year-old singer-songwriter, IFP award-winning composer, producer and multi-instrumentalist from Bengaluru, India. National solo champion fusing alternative rock, jazz and progressive metal.',
};

export const artist = {
  fullName: 'Shaan Belchada',
  age: 14, // ← update on birthday
  pressKitYear: '2026', // ← update each cycle
  city: 'Bengaluru, India',
  cityShort: 'Bengaluru',
  label: '',
  roles: ['Singer-Songwriter', 'Award-Winning Composer', 'Producer', 'Multi-Instrumentalist'],
  genres: ['Alternative Rock', 'Jazz', 'Progressive Metal', 'Singer-Songwriter'],
  instrumentsCount: '20+',
  yearsPlaying: 11,
  startedAge: 3,
  accolades: [
    'National solo-instrumentalist champion',
    'IFP (India Film Project) Award-Winning Composer — "Monster Inside"',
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

/** Manager / contact — pulled from the original EPK. */
export const contact = {
  managerName: 'Sonal',
  managerRole: 'Artist Manager',
  phone: '+91 97426 27776',
  phoneHref: 'tel:+919742627776',
  email: 'sonal.belchada@gmail.com',
  instagramDm: '@shaanbelchada.official',
  scope: 'Bookings · Press · Collaborations · Licensing',
};

/** YouTube channel — the Videos section pulls this channel's feed live. */
export const youtube = {
  handle: '@ShaanBelchada',
  channelId: 'UC4chuccCzMyvJhVg93zgY8w',
  channelUrl: 'https://www.youtube.com/@ShaanBelchada',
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
    kind: 'Second Album',
    year: '2026',
    date: 'Coming 2026',
    status: 'coming',
    badge: 'Coming 2026',
    desc: "Shaan's most personal record yet, and his first as a singer-songwriter — every lyric, melody, riff, beat and vocal written and performed entirely by him. A complete artist statement at fourteen. One artist. One vision. No compromises.",
  },
];

/** The 8 instrument tiles. `tip` shows on hover / spotlight. */
export const instruments = [
  { idx: 'Where it began', name: 'Drums', sub: 'Since age 3', hot: true, tip: 'His first and forever instrument — sat down at the kit at age 3 and never stood up.' },
  { idx: '02', name: 'Piano & Keys', sub: 'Classical & Jazz', tip: 'Formally trained in Western classical piano — fusing rich jazz harmony with cinematic composition.' },
  { idx: '03', name: 'Eight-String Guitar', sub: '8-string · Riffs & leads', tip: 'Extended-range eight-string riffs and soaring leads with a progressive-metal edge.' },
  { idx: '04', name: 'Bass', sub: '5-string low end', tip: 'Five-string groove that locks the low end to the drums he grew up playing.' },
  { idx: '05', name: 'Violin & Strings', sub: 'Bowed & acoustic', tip: 'Expressive bowed melodies and layered string textures recorded in-house.' },
  { idx: '06', name: 'Vocals', sub: 'Lead & harmony', tip: 'Lead and stacked harmonies — the voice at the centre of Words on a Paper.' },
  { idx: '07', name: 'Synthesizers', sub: 'Sound design', tip: 'Atmospheric sound design and analog-inspired textures — the studio itself as an instrument.' },
  { idx: 'The rest', name: '& 14 more', sub: 'Producer · Multi-instrumentalist', hot: true, tip: 'Writes, performs and produces every part himself — self-taught by ear across more than twenty instruments.' },
];

/** The three-pillar artistic identity. */
export const pillars = [
  { n: 'I.', t: 'Alternative Rock', s: 'the nerve', p: 'The emotional gut-punch — raw, direct and unguarded. The voice of the songs and the spirit of the writing.' },
  { n: 'II.', t: 'Jazz', s: 'the brain', p: 'Harmonic intelligence — dense chords, adventurous changes and a taste for tension and release learned at the piano.' },
  { n: 'III.', t: 'Progressive Metal', s: 'the engine', p: "Technical ferocity and precision — a drummer's soul at the centre of it all, driving arrangements that never sit still." },
];

export const genreTags = [
  { t: 'Alternative Rock', hot: true },
  { t: 'Jazz', hot: true },
  { t: 'Progressive Metal', hot: true },
  { t: 'Singer-Songwriter' },
  { t: 'Indie Rock' },
  { t: 'Art Rock' },
  { t: 'Western Classical' },
  { t: 'Hindustani Classical' },
];

/** Approved, copy-paste press bios. */
export const bios = {
  short:
    'Shaan Belchada is a 14-year-old singer-songwriter, IFP award-winning composer and multi-instrumentalist from Bengaluru, India — a national solo champion honoured at India Film Project (Asia’s largest creativity festival) for his original song “Monster Inside,” fusing alternative rock, jazz and progressive metal ahead of his 2026 vocal album Words on a Paper.',
  full:
    'Shaan Belchada is a 14-year-old singer-songwriter, award-winning composer and multi-instrumentalist from Bengaluru, India, who began playing drums at the age of three and has since mastered more than twenty instruments. Both a national solo-instrumentalist champion and an IFP (India Film Project) award winner — honoured at Asia’s largest creativity and culture festival for composing the original track “Monster Inside” — he is trained in Western classical piano and drums with roots in Hindustani classical music, writing, performing and producing his own music across alternative rock, jazz and progressive metal. Following his instrumental debut album Echoes of the Undiscovered Earth and solo-piano EP The Harrowing (both 2025), his 2026 album Words on a Paper marks his arrival as a complete self-contained singer-songwriter.',
  caption:
    'Shaan Belchada — 14-year-old singer-songwriter, IFP award-winning composer (“Monster Inside”) & national solo champion from Bengaluru. 20+ instruments · Alternative rock × jazz × progressive metal. New album Words on a Paper coming 2026.',
};

/** Downloadable / linked press assets. */
export const pressAssets = [
  { name: 'Official Press Portrait', file: '/images/gallery/mr-solo-03.jpg', spec: 'High-Res · JPG', note: 'Primary press portrait. Credit “Shaan Belchada”.' },
  { name: 'Stage Silhouette Photo', file: '/images/shoot/hero-1.jpg', spec: '2880px · JPG', note: 'Wide editorial hero photo.' },
  { name: 'SB Monogram — White', file: '/press/sb-monogram-white.png', spec: '500 × 500 · PNG · transparent', note: 'For dark backgrounds.' },
  { name: 'Echoes — Album Art', file: '/press/cover-echoes-undiscovered-earth.png', spec: '470 × 470 · PNG', note: 'Use uncropped.' },
  { name: 'The Harrowing — EP Art', file: '/press/cover-the-harrowing.png', spec: '470 × 470 · PNG', note: 'Use uncropped.' },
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
