import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/lib/content';

export default function Nav({ alwaysShow = false }: { alwaysShow?: boolean }) {
  return (
    <nav className={`nav${alwaysShow ? ' show' : ''}`} id="nav">
      <Link className="nav-brand" href="/">
        <Image src="/images/sb-monogram-white.png" alt="" width={34} height={34} />
        <span>Shaan Belchada</span>
      </Link>
      <div className="nav-links">
        {nav.map((n) => {
          const href = n.href.startsWith('#') ? `/${n.href}` : n.href;
          return (
            <Link key={n.href} href={href}>
              {n.label}
            </Link>
          );
        })}
        <Link className="nav-cta" href="/#press">
          Press Kit ↓
        </Link>
      </div>
    </nav>
  );
}
