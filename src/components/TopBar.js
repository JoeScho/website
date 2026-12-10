'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

// The logo and controls sit 12px from the top and are 40px tall. The strip is solid to
// 8px below them, then fades out (see .top-bar in globals.css).
const SOLID = 60;

// Phones only: a strip behind the fixed logo and controls so text doesn't scroll
// under them; below them it fades, so text disappears gradually. It takes the
// background of whichever top-level block of the page (hero, section, footer) is
// under it, so it blends into white sections and raised bands alike, and follows
// the theme.
export default function TopBar() {
  const pathname = usePathname();
  const ref = useRef(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure after client-side navigation
  useEffect(() => {
    const bar = ref.current;
    if (!bar) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const page = getComputedStyle(document.body).backgroundColor;
      const under = document.elementFromPoint(window.innerWidth / 2, SOLID);
      const block = under?.closest('main > *, body > footer');
      const colour = block ? getComputedStyle(block).backgroundColor : '';
      const transparent = !colour || colour === 'transparent' || colour === 'rgba(0, 0, 0, 0)';
      bar.style.setProperty('--top-bar', transparent ? page : colour);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // The theme toggle swaps a class on <html>.
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="top-bar no-print pointer-events-none fixed inset-x-0 top-0 z-30 h-[92px] sm:hidden"
    />
  );
}
