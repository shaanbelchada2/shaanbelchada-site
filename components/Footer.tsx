import Image from 'next/image';
import Link from 'next/link';
import { artist } from '@/lib/content';
import type { SiteLinks } from '@/lib/cms';

export default function Footer({ links }: { links: SiteLinks }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="/images/sb-monogram-white.png" alt="Shaan Belchada official monogram" width={30} height={30} unoptimized />
          <span>Shaan Belchada</span>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/#music">Discography</Link>
          <Link href="/photos">Photos</Link>
          <Link href="/press-kit">Press Kit</Link>
          <Link href="/#contact">Bookings</Link>
          <a href={links.spotify} target="_blank" rel="noopener">
            Spotify
          </a>
          <a href={links.appleMusic} target="_blank" rel="noopener">
            Apple Music
          </a>
          <a href={links.youtube} target="_blank" rel="noopener">
            YouTube
          </a>
          <a href={links.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
        </nav>
        <div>
          © {artist.pressKitYear} Shaan Belchada · Bengaluru, India · All rights reserved
        </div>
      </div>
    </footer>
  );
}
