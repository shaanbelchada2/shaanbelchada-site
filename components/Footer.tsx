import Image from 'next/image';
import { artist } from '@/lib/content';
import type { SiteLinks } from '@/lib/cms';

export default function Footer({ links }: { links: SiteLinks }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Image src="/images/sb-monogram-white.png" alt="" width={30} height={30} />
        <span>Shaan Belchada</span>
      </div>
      <div className="footer-links">
        <a href={links.spotify} target="_blank" rel="noopener">
          Spotify
        </a>
        <a href={links.youtube} target="_blank" rel="noopener">
          YouTube
        </a>
        <a href={links.instagram} target="_blank" rel="noopener">
          Instagram
        </a>
        <a href="/press-kit">Press Kit</a>
      </div>
      <div>
        © {artist.pressKitYear} · {artist.label} · All rights reserved
      </div>
    </footer>
  );
}
