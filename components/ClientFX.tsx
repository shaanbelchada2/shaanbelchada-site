'use client';

import { useEffect } from 'react';

/**
 * All client-side flourishes in one place:
 *  - cinematic stage entrance curtain on load
 *  - top scroll-progress hairline
 *  - crisp custom precision cursor (dot + lagging ring + action label)
 *  - 3D perspective tilt on album covers
 *  - scroll-reveal for .rv elements
 *  - sticky nav that appears after the hero
 *  - seamless marquee duplication
 */
export default function ClientFX() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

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

    // Top scroll progress hairline + scroll-scrubbed element choreography
    const bar = document.getElementById('scroll-bar');
    const scrubEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scrub]'));
    let scrubRaf = 0;

    const updateScrub = () => {
      scrubRaf = 0;
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${pct})`;
      }
      const vh = window.innerHeight || 900;
      for (const el of scrubEls) {
        if (reduced) {
          el.style.setProperty('--p', '1');
          continue;
        }
        const rect = el.getBoundingClientRect();
        const offset = parseFloat(el.dataset.scrubOffset || '0');
        const startY = vh * (0.96 - offset * 0.4);
        const endY = vh * (0.36 - offset * 0.25);
        // Smooth cubic ease linked directly to scroll position
        const raw = (startY - rect.top) / Math.max(1, startY - endY);
        const clamped = Math.min(1, Math.max(0, raw));
        let p = 1 - Math.pow(1 - clamped, 2.2);
        // Gentle exit as element leaves the top of the viewport
        if (rect.bottom < vh * 0.16) {
          const out = Math.min(1, Math.max(0.15, rect.bottom / (vh * 0.16)));
          p = Math.min(p, out);
        }
        el.style.setProperty('--p', p.toFixed(3));
      }
    };

    const onScroll = () => {
      if (!scrubRaf) {
        scrubRaf = window.requestAnimationFrame(updateScrub);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrub();

    // Crisp custom cursor
    const dot = document.getElementById('c-dot');
    const ring = document.getElementById('c-ring');
    const labelEl = document.getElementById('c-label');
    let rafId = 0;
    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let cursorReady = false;

    const onMouseMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!cursorReady) {
        rx = tx;
        ry = ty;
        cursorReady = true;
        document.documentElement.classList.add('has-custom-cursor');
      }
      if (dot) {
        dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('a, button, [data-cursor], .inst-cell, .hpanel');
      if (ring && labelEl) {
        if (target) {
          ring.classList.add('hover');
          const lbl = target.dataset.cursor || '';
          labelEl.textContent = lbl;
          ring.classList.toggle('labeled', lbl.length > 0);
        } else {
          ring.classList.remove('hover', 'labeled');
          labelEl.textContent = '';
        }
      }
    };

    const onMouseLeave = () => {
      document.documentElement.classList.remove('has-custom-cursor');
      cursorReady = false;
    };

    const tick = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ring && cursorReady) {
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (!reduced && !coarse) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
      rafId = window.requestAnimationFrame(tick);
    }

    // 3D tilt on album cover links
    const covers = Array.from(document.querySelectorAll<HTMLElement>('.cover-link'));
    const cleanups: (() => void)[] = [];
    if (!reduced) {
      covers.forEach((card) => {
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
        };
        const leave = () => {
          card.style.transform = '';
        };
        card.addEventListener('mousemove', move);
        card.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', move);
          card.removeEventListener('mouseleave', leave);
        });
      });
    }

    return () => {
      revealIO.disconnect();
      navIO?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scrubRaf) window.cancelAnimationFrame(scrubRaf);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div id="scroll-bar" className="scroll-bar" aria-hidden="true" />
      <div id="c-dot" className="c-dot" aria-hidden="true" />
      <div id="c-ring" className="c-ring" aria-hidden="true">
        <span id="c-label" className="c-label" />
      </div>
    </>
  );
}
