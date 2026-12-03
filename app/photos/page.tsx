import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ClientFX from '@/components/ClientFX';
import PhotosGallery from '@/components/PhotosGallery';
import { getContent } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'Photos',
  description: 'Studio and live photography of Shaan Belchada.',
};

export const dynamic = 'force-dynamic';

export default async function PhotosPage() {
  const content = await getContent();
  const { theme } = content;

  const themeVars = {
    '--bg': theme.bg,
    '--bg-2': theme.bg2,
    '--panel': theme.panel,
    '--red': theme.accent,
    '--red-hot': theme.accentHot,
    '--cream': theme.ink,
    '--ash': theme.muted,
  } as CSSProperties;

  return (
    <div className="site-theme-root" data-radius={theme.radius} style={themeVars}>
      <Nav alwaysShow />
      <main>
        <PhotosGallery categories={content.photoCategories} />
      </main>
      <Footer links={content.links} />
      <ClientFX />
    </div>
  );
}
