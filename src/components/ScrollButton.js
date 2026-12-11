'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { sections } from '../lib/sections';
import Arrow from './Arrow';

const DOCK_AT = 48; // px scrolled before the hero arrow flies to the corner
const PASSED = 80; // a section whose top is above this counts as reached

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => !window.matchMedia('(min-width: 640px)').matches;

// A solid button fixed bottom right, shown once you've scrolled a little. While there's
// a section below, it's a down arrow that jumps to it (mobile only): on the homepage the
// hero's down arrow flies into the corner to become it, and flies back at the top. Past
// the last section, or on a page without sections, the arrow turns round and it takes
// you back to the top, on every screen size.
export default function ScrollButton() {
  const pathname = usePathname();
  const ref = useRef(null);
  const loaded = useRef(false);
  const [docked, setDocked] = useState(false);
  const [shown, setShown] = useState(false);
  const [next, setNext] = useState(sections[0]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure after client-side navigation, which may not scroll
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setDocked(window.scrollY > DOCK_AT);
      // At the bottom of the page there's nowhere further to jump, even if the last
      // section is too short to reach the top.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const below = ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) > PASSED;
      setNext(atBottom ? null : (sections.find(below) ?? null));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const button = ref.current;
    const arrow = document.getElementById('hero-arrow');

    // The hero arrow is hidden on mobile while the button stands in for it (see globals.css).
    const settle = () => {
      if (docked) root.dataset.arrowDocked = '';
      else delete root.dataset.arrowDocked;
      setShown(docked);
    };

    // Landing part way down the page, or no room for motion: no flight, just swap.
    if (!loaded.current || !button || !arrow || prefersReducedMotion() || !isMobile()) {
      loaded.current = true;
      settle();
      return;
    }

    // Fly between the hero arrow's spot and the corner, fading the solid button in or out.
    const a = arrow.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    const style = getComputedStyle(button);
    const atArrow = {
      transform: `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px)`,
      backgroundColor: 'transparent',
      color: getComputedStyle(arrow).color,
    };
    const atCorner = { transform: 'translate(0, 0)', backgroundColor: style.backgroundColor, color: style.color };
    const timing = { duration: 550, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' };

    if (docked) {
      settle();
      const flight = button.animate([atArrow, atCorner], timing);
      return () => flight.cancel();
    }
    const flight = button.animate([atCorner, atArrow], { ...timing, fill: 'forwards' });
    flight.onfinish = () => {
      settle();
      flight.cancel();
    };
    return () => flight.cancel();
  }, [docked]);

  const toTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname);
  };

  // Hidden with visibility as well as opacity so it drops out of the tab order. On desktop
  // only the back-to-top form shows.
  const hidden = 'pointer-events-none invisible opacity-0';
  return (
    <a
      ref={ref}
      href={next ? `#${next.id}` : '#main'}
      onClick={next ? undefined : toTop}
      className={`arrow-button no-print fixed right-3 bottom-3 z-40 flex size-10 items-center justify-center rounded-[9px] bg-ink text-xl text-paper transition-[opacity,visibility] ${shown ? '' : hidden} ${next ? 'sm:pointer-events-none sm:invisible sm:opacity-0' : ''}`}
    >
      <span className="sr-only">{next ? `Next section: ${next.label}` : 'Back to top'}</span>
      <span
        aria-hidden="true"
        className={`transition-transform duration-500 ease-[cubic-bezier(0.5,0,0.2,1.4)] motion-reduce:transition-none ${next ? '' : 'rotate-180'}`}
      >
        <Arrow direction="down" className="size-[1em]" />
      </span>
    </a>
  );
}
