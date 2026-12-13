'use client';

import { useEffect } from 'react';

const SETTLE_WINDOW_MS = 4000;
const USER_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;

/**
 * When the page is opened with `#<id>` in the URL (e.g. after the
 * `/category/course/schedule` → `#schedules` redirect), scroll to that element
 * and keep it in view while content above it is still loading in.
 *
 * The browser's own anchor jump happens once, on first paint; sections that
 * load client-side afterwards (fee/EMI card, images) push the target down and
 * the visitor ends up above it. This re-aligns on every layout change for a
 * short window, and stops at once if the visitor scrolls, taps or types.
 */
export function useScrollToHashOnLoad(id: string) {
  useEffect(() => {
    if (window.location.hash !== `#${id}`) return;

    let stopped = false;
    const align = () => {
      if (stopped) return;
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    };

    const stop = () => {
      stopped = true;
      observer.disconnect();
      window.clearTimeout(timer);
      USER_EVENTS.forEach((type) => window.removeEventListener(type, stop));
    };

    const observer = new ResizeObserver(align);
    observer.observe(document.body);
    const timer = window.setTimeout(stop, SETTLE_WINDOW_MS);
    USER_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));

    align();
    return stop;
  }, [id]);
}
