'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/lib/content';

export default function Nav({ alwaysShow = false }: { alwaysShow?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <nav className={`nav${alwaysShow ? ' show' : ''}${menuOpen ? ' menu-open' : ''}`} id="nav">
      <div className="nav-inner">
        <Link className="nav-brand" href="/" onClick={() => setMenuOpen(false)}>
          <Image src="/images/sb-monogram-white.png" alt="Shaan Belchada monogram" width={34} height={34} unoptimized />
          <span>Shaan Belchada</span>
        </Link>

        <div className="nav-links">
          {nav.map((n) => {
            const href = n.href.startsWith('#') ? `/${n.href}` : n.href;
            return (
              <Link key={n.href} href={href} onClick={() => setMenuOpen(false)}>
                {n.label}
              </Link>
            );
          })}
          <Link className="nav-cta" href="/#press" onClick={() => setMenuOpen(false)}>
            Press Kit ↓
          </Link>
          <button
            type="button"
            className="nav-burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="nav-drawer">
          {nav.map((n) => {
            const href = n.href.startsWith('#') ? `/${n.href}` : n.href;
            return (
              <Link key={n.href} href={href} onClick={() => setMenuOpen(false)}>
                {n.label}
              </Link>
            );
          })}
          <Link className="nav-drawer-cta" href="/press-kit" onClick={() => setMenuOpen(false)}>
            Open Electronic Press Kit →
          </Link>
        </div>
      )}
    </nav>
  );
}
