import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Music from '@/components/Music';
import Videos from '@/components/Videos';
import Instruments from '@/components/Instruments';
import Identity from '@/components/Identity';
import InstagramSection from '@/components/InstagramSection';
import Press from '@/components/Press';
import Connect from '@/components/Connect';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ClientFX from '@/components/ClientFX';
import { getLatestVideos } from '@/lib/youtube';
import { getContent } from '@/lib/cms';

// Revalidate hourly (YouTube feed); team saves in /admin revalidate instantly.
export const revalidate = 3600;

export default async function Home() {
  const [videos, content] = await Promise.all([getLatestVideos(6), getContent()]);

  return (
    <>
      <Nav />
      <main>
        <Hero tagline={content.text.tagline} images={content.images} links={content.links} />
        <Marquee />
        <About text={content.text} />
        <Music images={content.images} links={content.links} />
        <Videos videos={videos} links={content.links} />
        <Instruments />
        <Identity />
        <InstagramSection reels={content.reels} links={content.links} />
        <Press />
        <Connect links={content.links} />
        <Contact contact={content.contact} links={content.links} />
      </main>
      <Footer links={content.links} />
      <ClientFX />
    </>
  );
}
