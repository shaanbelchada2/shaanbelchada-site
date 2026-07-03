import Image from 'next/image';
import { nav } from '@/lib/content';

export default function Nav() {
  return (
    <nav className="nav" id="nav">
      <a className="nav-brand" href="#hero">
        <Image src="/images/sb-monogram-white.png" alt="" width={34} height={34} />
        <span>Shaan Belchada</span>
      </a>
      <div className="nav-links">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
        <a className="nav-cta" href="#press">
          Press Kit ↓
        </a>
      </div>
    </nav>
  );
}
