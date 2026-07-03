'use client';

import { useEffect } from 'react';

/**
 * All client-side flourishes in one place:
 *  - scroll-reveal for .rv elements
 *  - sticky nav that appears after the hero
 *  - seamless marquee duplication
 * Server components stay static HTML; this just enhances them.
 */
export default function ClientFX() {
  useEffect(() => {
    // Scroll reveal
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.rv').forEach((el) => revealIO.observe(el));

    // Nav appears after hero scrolls out
    const nav = document.getElementById('nav');
    const hero = document.getElementById('hero');
    let navIO: IntersectionObserver | undefined;
    if (nav && hero) {
      navIO = new IntersectionObserver(
        (entries) => nav.classList.toggle('show', !entries[0].isIntersecting),
        { threshold: 0.06 }
      );
      navIO.observe(hero);
    }

    // Duplicate marquee content for a seamless loop
    const mq = document.getElementById('mq');
    if (mq && mq.dataset.doubled !== '1') {
      mq.innerHTML += mq.innerHTML;
      mq.dataset.doubled = '1';
    }

    return () => {
      revealIO.disconnect();
      navIO?.disconnect();
    };
  }, []);

  return null;
}
