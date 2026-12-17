'use client';

import { useEffect } from 'react';

/* The site-wide bits of assets/site.js: mobile menu, sticky nav state and the
   scroll-progress bar. Runs once, from the root layout. */
export default function SiteChrome() {
  useEffect(() => {
    const btn = document.querySelector('.burger') as HTMLElement | null;
    const menu = document.getElementById('menu') as HTMLElement | null;
    const nav = document.querySelector('header.nav') as HTMLElement | null;
    const cleanups: Array<() => void> = [];
    const on = (target: any, type: string, fn: any, opts?: any) => {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    };

    /* ---------- mobile menu ---------- */
    if (btn && menu) {
      const set = (open: boolean) => {
        menu.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
      };
      on(btn, 'click', () => set(!menu.classList.contains('open')));
      on(menu, 'click', (e: any) => { if (e.target.closest('a')) set(false); });
      on(document, 'keydown', (e: any) => {
        if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); }
      });
      on(document, 'click', (e: any) => {
        if (menu.classList.contains('open') && !e.target.closest('.nav')) set(false);
      });
      on(window, 'resize', () => { if (window.innerWidth > 960) set(false); });
    }

    /* ---------- sticky nav state + scroll progress ---------- */
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    cleanups.push(() => bar.remove());

    let ticking = false;
    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle('scrolled', y > 12);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
      ticking = false;
    }
    on(window, 'scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
