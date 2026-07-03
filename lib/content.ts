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
 *    - instagram.posts[]         → paste 6 real post/reel URLs
 * ============================================================================
 */

export const site = {
  name: 'Shaan Belchada',
  domain: 'shaanbelchada.com',
  url: 'https://shaanbelchada.com',
  // Stable host used for absolute asset URLs (OG image) so social previews work
  // before AND after the custom domain is connected. Update to the custom
  // domain once shaanbelchada.com is live if desired (optional — vercel.app persists).
  shareBase: 'https://shaanbelchada.vercel.app',
  tagline: 'Every lyric. Every riff. Every beat. One artist.',
  description:
    'Official website of Shaan Belchada — a 13-year-old singer-songwriter, composer, producer and multi-instrumentalist from Bengaluru, India. Alternative rock, jazz and progressive metal, every note by one artist.',
};

export const artist = {
  fullName: 'Shaan Belchada',
  age: 13, // ← update on birthday
  pressKitYear: '2025–2026', // ← update each cycle
  city: 'Bengaluru, India',
  cityShort: 'Bengaluru',
  label: 'Sansona Music',
  roles: ['Singer-Songwriter', 'Composer', 'Producer', 'Multi-Instrumentalist'],
  genres: ['Alternative Rock', 'Jazz', 'Progressive Metal', 'Singer-Songwriter'],
  instrumentsCount: '20+',
  yearsPlaying: 10,
  startedAge: 3,
  accolades: [
    'Trinity College London Grade 8 — Distinction',
    'First Prize, Bandit by Furtados Music',
  ],
};

/** Headline stats shown on the hero + press-kit cover. */
export const stats = [
  { n: '20+', l: 'Instruments' },
  { n: '10', l: 'Years Playing' },
  { n: 'Gr. 8', l: 'Trinity · Distinction' },
  { n: '1st', l: 'Prize · Bandit by Furtados' },
];

/** All outbound links in one place. */
export const links = {
  spotify: 'https://open.spotify.com/artist/7kxoDGJDPGkzY9UARliB0R',
  appleMusic: 'https://music.apple.com/in/artist/shaan-belchada',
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
    desc: "Shaan's most personal record yet, and his first as a singer-songwriter — every lyric, melody, riff, beat and vocal written and performed entirely by him. A complete artist statement at thirteen. One artist. One vision. No compromises.",
  },
];

/** The 8 instrument tiles. First & last are highlighted. `tip` shows on hover. */
export const instruments = [
  { idx: 'Where it began', name: 'Drums', sub: 'Since age 3 · Trinity', hot: true, tip: 'His first and forever instrument — sat down at the kit at age 3, Trinity-certified.' },
  { idx: '02', name: 'Piano & Keys', sub: 'Grade 8 Distinction', tip: 'Formally trained in Western classical piano — Trinity Grade 8 with Distinction.' },
  { idx: '03', name: 'Guitar', sub: 'Riffs & leads', tip: 'Rhythm and lead — riffs with a progressive-metal edge.' },
  { idx: '04', name: 'Bass', sub: 'Low end', tip: 'Locks the low end to the drums he grew up playing.' },
  { idx: '05', name: 'Synthesizers', sub: 'Sound design', tip: 'Texture and sound design — the studio itself as an instrument.' },
  { idx: '06', name: 'Vocals', sub: 'Lead & harmony', tip: 'Lead and harmony — the voice of Words on a Paper.' },
  { idx: '07', name: 'Production', sub: 'Writer · Producer', tip: 'Writes, performs and produces every part himself — one artist, start to finish.' },
  { idx: 'The rest', name: '& 14 more', sub: 'Self-taught · counting', hot: true, tip: 'Self-taught by ear through pure curiosity — and the count keeps climbing.' },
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
    'Shaan Belchada is a 13-year-old singer-songwriter, composer and multi-instrumentalist from Bengaluru, India, fusing alternative rock, jazz and progressive metal across two self-produced releases — with a third album, Words on a Paper, arriving in 2026.',
  full:
    "Shaan Belchada is a singer-songwriter, composer and multi-instrumentalist from Bengaluru, India, who began playing drums at the age of three and has since taught himself more than twenty instruments. A Trinity College London Grade 8 Distinction holder and First Prize winner at Furtados Music's Bandit solo-instrumentalist competition, he writes, performs and produces his own music — a fusion of alternative rock, jazz and progressive metal. His debut album Echoes of the Undiscovered Earth and solo-piano EP The Harrowing (both 2025) established a cinematic instrumental voice; his 2026 album Words on a Paper marks his arrival as a fully self-contained singer-songwriter. He records for Sansona Music.",
  caption:
    'Shaan Belchada — 13-year-old singer-songwriter and multi-instrumentalist from Bengaluru. Alternative rock × jazz × progressive metal, every note written, performed and produced by one artist. Trinity Grade 8 Distinction · 1st Prize, Bandit by Furtados. New album Words on a Paper coming 2026.',
};

/** Downloadable / linked press assets. */
export const pressAssets = [
  { name: 'Studio Press Photo', file: '/press/shaan-belchada-press-photo.png', spec: '941 × 1672 · PNG', note: 'Primary press photo. Credit “Courtesy of Sansona Music”.' },
  { name: 'SB Monogram — White', file: '/press/sb-monogram-white.png', spec: '500 × 500 · PNG · transparent', note: 'For dark backgrounds.' },
  { name: 'SB Monogram — Black', file: '/press/sb-monogram-black.png', spec: '500 × 500 · PNG · transparent', note: 'For light backgrounds.' },
  { name: 'Echoes — Album Art', file: '/press/cover-echoes-undiscovered-earth.png', spec: '470 × 470 · PNG', note: 'Use uncropped.' },
  { name: 'The Harrowing — EP Art', file: '/press/cover-the-harrowing.png', spec: '470 × 470 · PNG', note: 'Use uncropped.' },
  { name: 'Full Press Kit (PDF)', file: '/press/Shaan-Belchada-Press-Kit.pdf', spec: 'PDF · print-ready', note: 'Complete EPK document.' },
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
  posts: [
    { permalink: links.instagram, caption: 'Latest from the studio', kind: 'reel' as const },
    { permalink: links.instagram, caption: 'Behind the music', kind: 'post' as const },
    { permalink: links.instagram, caption: 'Live takes', kind: 'reel' as const },
    { permalink: links.instagram, caption: 'Cover of the week', kind: 'reel' as const },
    { permalink: links.instagram, caption: 'Writing sessions', kind: 'post' as const },
    { permalink: links.instagram, caption: 'On the kit', kind: 'reel' as const },
  ],
};

/** Section anchors used by the nav. */
export const nav = [
  { href: '#about', label: 'About' },
  { href: '#music', label: 'Music' },
  { href: '#videos', label: 'Videos' },
  { href: '#latest', label: 'Latest' },
  { href: '#press', label: 'Press Kit' },
  { href: '#contact', label: 'Contact' },
];
