import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';
import { getContent } from '@/lib/cms';
import { getBaseHost, getOgImageUrl, getRobotsConfig, parseKeywords } from '@/lib/seo';
import './globals.css';

const display = Plus_Jakarta_Sans({ weight: ['600', '700', '800'], subsets: ['latin'], variable: '--font-display', display: 'swap' });
const serif = Instrument_Serif({ weight: '400', style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-serif', display: 'swap' });
const body = Inter({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], variable: '--font-body', display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const baseHost = getBaseHost();
  const content = await getContent();
  const ogImageUrl = getOgImageUrl(content, baseHost);
  const keywords = parseKeywords(content.seo.keywords);

  const verification: Metadata['verification'] = {};
  if (content.seo.googleSiteVerification) {
    verification.google = content.seo.googleSiteVerification;
  }
  if (content.seo.bingSiteVerification) {
    verification.other = { 'msvalidate.01': content.seo.bingSiteVerification };
  }

  return {
    metadataBase: new URL(baseHost),
    title: {
      default: content.seo.homeTitle,
      template: '%s | Shaan Belchada',
    },
    description: content.seo.homeDescription,
    applicationName: 'Shaan Belchada',
    category: 'music',
    keywords,
    authors: [{ name: 'Shaan Belchada', url: baseHost }],
    creator: 'Shaan Belchada',
    publisher: 'Shaan Belchada',
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      title: content.seo.homeTitle,
      description: content.seo.homeDescription,
      url: baseHost,
      siteName: 'Shaan Belchada',
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          type: 'image/jpeg',
          width: 1200,
          height: 630,
          alt: 'Shaan Belchada — Official Website & Music',
        },
      ],
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: content.seo.homeTitle,
      description: content.seo.homeDescription,
      images: [ogImageUrl],
    },
    robots: getRobotsConfig(),
    ...(Object.keys(verification).length > 0 ? { verification } : {}),
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#7c3aed',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
