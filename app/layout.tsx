import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { site, artist, links } from '@/lib/content';
import './globals.css';

const display = Plus_Jakarta_Sans({ weight: ['600', '700', '800'], subsets: ['latin'], variable: '--font-display', display: 'swap' });
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-serif', display: 'swap' });
const body = Inter({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Shaan Belchada — Singer-Songwriter · Composer · Multi-Instrumentalist',
    template: '%s — Shaan Belchada',
  },
  description: site.description,
  keywords: [
    'Shaan Belchada',
    'alternative metal India',
    'Indian metal scene',
    'progressive metal India',
    'Bengaluru musician',
    'singer-songwriter India',
    'multi-instrumentalist',
    'progressive metal',
    'jazz',
    'alternative rock',
    'Monster Inside IFP',
    'Echoes of the Undiscovered Earth',
    'The Harrowing',
    'Words on a Paper',
    'Merchant Records',
  ],
  authors: [{ name: 'Shaan Belchada' }],
  creator: 'Shaan Belchada',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    title: 'Shaan Belchada — Official Website',
    description:
      'Redefining the alternative metal scene pouring out of India with smooth vocals, jazz piano voicings & heavy eight-string guitar arrangements. Upcoming concept album Words on a Paper releasing January 2027 under Merchant Records.',
    url: site.url,
    siteName: 'Shaan Belchada',
    // Absolute host so link previews resolve even before the custom domain is
    // connected (the vercel.app URL keeps serving the image afterwards too).
    images: [{ url: `${site.shareBase}/og.jpg`, width: 1200, height: 630, alt: 'Shaan Belchada — redefining alternative metal out of India' }],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaan Belchada — Official Website',
    description:
      'Smooth vocals, jazz piano elements & heavy 8-string guitar arrangements redefining alternative metal out of India. Concept album Words on a Paper arriving Jan 2027 via Merchant Records.',
    images: [`${site.shareBase}/og.jpg`],
  },
  robots: { index: true, follow: true },
  // Favicon (app/icon.svg) and Apple touch icon (app/apple-icon.png) are
  // auto-detected by Next from the app directory.
};

export const viewport: Viewport = {
  themeColor: '#0a0708',
  colorScheme: 'dark',
};

// JSON-LD structured data for rich results.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  name: 'Shaan Belchada',
  alternateName: 'Shaan Belchada',
  url: site.url,
  email: 'management@shaanbelchada.com',
  image: `${site.url}/images/shaan-hero.jpg`,
  genre: artist.genres,
  foundingLocation: { '@type': 'Place', name: 'Bengaluru, India' },
  member: {
    '@type': 'Person',
    name: 'Shaan Belchada',
    jobTitle: 'Singer-Songwriter, Composer, Producer, Multi-Instrumentalist',
    birthPlace: { '@type': 'Place', name: 'Bengaluru, India' },
  },
  album: [
    { '@type': 'MusicAlbum', name: 'Echoes of the Undiscovered Earth', datePublished: '2025-07' },
    { '@type': 'MusicAlbum', name: 'The Harrowing', datePublished: '2025-10' },
    { '@type': 'MusicAlbum', name: 'Words on a Paper', datePublished: '2027-01', recordLabel: 'Merchant Records' },
  ],
  sameAs: [links.spotify, links.appleMusic, links.youtube, links.instagram, links.facebook, links.linktree],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
