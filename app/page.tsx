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

// Revalidate the whole page hourly so the YouTube feed stays current.
export const revalidate = 3600;

export default async function Home() {
  const videos = await getLatestVideos(6);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Music />
        <Videos videos={videos} />
        <Instruments />
        <Identity />
        <InstagramSection />
        <Press />
        <Connect />
        <Contact />
      </main>
      <Footer />
      <ClientFX />
    </>
  );
}
