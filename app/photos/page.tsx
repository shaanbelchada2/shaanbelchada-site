import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ClientFX from '@/components/ClientFX';
import PhotosGallery from '@/components/PhotosGallery';
import { getContent, getThemeStyle } from '@/lib/cms';
import { buildPhotosJsonLd, getBaseHost, getOgImageUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const baseHost = getBaseHost();
  const content = await getContent();
  const ogImageUrl = getOgImageUrl(content, baseHost);

  return {
    title: content.seo.photosTitle,
    description: content.seo.photosDescription,
    alternates: { canonical: '/photos' },
    openGraph: {
      type: 'website',
      title: `${content.seo.photosTitle} | Shaan Belchada`,
      description: content.seo.photosDescription,
      url: `${baseHost}/photos`,
      siteName: 'Shaan Belchada',
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          type: 'image/jpeg',
          width: 1200,
          height: 630,
          alt: 'Shaan Belchada — Official Photos & High-Res Press Gallery',
        },
      ],
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${content.seo.photosTitle} | Shaan Belchada`,
      description: content.seo.photosDescription,
      images: [ogImageUrl],
    },
  };
}

export const dynamic = 'force-dynamic';

export default async function PhotosPage() {
  const content = await getContent();
  const { theme } = content;
  const themeVars = getThemeStyle(theme);
  const jsonLd = buildPhotosJsonLd(content, getBaseHost());

  return (
    <div className="site-theme-root" data-preset={theme.preset} data-radius={theme.radius} style={themeVars}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav alwaysShow />
      <main>
        <PhotosGallery categories={content.photoCategories} />
      </main>
      <Footer links={content.links} />
      <ClientFX />
    </div>
  );
}
