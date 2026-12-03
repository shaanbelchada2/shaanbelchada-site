import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ClientFX from '@/components/ClientFX';
import PhotosGallery from '@/components/PhotosGallery';
import { getContent, getThemeStyle } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'Photos',
  description: 'Studio and live photography of Shaan Belchada.',
};

export const dynamic = 'force-dynamic';

export default async function PhotosPage() {
  const content = await getContent();
  const { theme } = content;
  const themeVars = getThemeStyle(theme);

  return (
    <div className="site-theme-root" data-preset={theme.preset} data-radius={theme.radius} style={themeVars}>
      <Nav alwaysShow />
      <main>
        <PhotosGallery categories={content.photoCategories} />
      </main>
      <Footer links={content.links} />
      <ClientFX />
    </div>
  );
}
