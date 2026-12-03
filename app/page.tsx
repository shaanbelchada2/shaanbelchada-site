import type { CSSProperties, ReactNode } from 'react';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import InteractiveStory from '@/components/InteractiveStory';
import Music from '@/components/Music';
import Videos from '@/components/Videos';
import InstagramSection from '@/components/InstagramSection';
import Press from '@/components/Press';
import Connect from '@/components/Connect';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ClientFX from '@/components/ClientFX';
import { getLatestVideos } from '@/lib/youtube';
import { getContent, type SectionId } from '@/lib/cms';

// Revalidate hourly (YouTube feed); team saves in /admin revalidate instantly.
export const revalidate = 3600;

export default async function Home() {
  const [videos, content] = await Promise.all([getLatestVideos(6), getContent()]);
  const { theme, layout } = content;

  const themeVars = {
    '--bg': theme.bg,
    '--bg-2': theme.bg2,
    '--panel': theme.panel,
    '--red': theme.accent,
    '--red-hot': theme.accentHot,
    '--cream': theme.ink,
    '--ash': theme.muted,
  } as CSSProperties;

  const sections: Record<SectionId, ReactNode> = {
    about: <InteractiveStory key="about" text={content.text} />,
    music: <Music key="music" releases={content.releases} images={content.images} imageFrames={content.imageFrames} links={content.links} heading={content.text.musicHeading} />,
    videos: <Videos key="videos" videos={videos} links={content.links} />,
    instruments: null,
    identity: null,
    instagram: <InstagramSection key="instagram" reels={content.reels} links={content.links} />,
    press: <Press key="press" />,
    connect: <Connect key="connect" links={content.links} />,
    contact: <Contact key="contact" contact={content.contact} links={content.links} />,
  };

  const visibleOrder = layout.order.filter((id) => !layout.hidden.includes(id));

  return (
    <div className="site-theme-root" data-radius={theme.radius} style={themeVars}>
      <Nav />
      <main>
        <Hero text={content.text} images={content.images} imageFrames={content.imageFrames} links={content.links} />
        <Marquee />
        {visibleOrder.map((id) => sections[id])}
      </main>
      <Footer links={content.links} />
      <ClientFX />
    </div>
  );
}
