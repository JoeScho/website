'use client';

import { useEffect, useRef, useState } from 'react';
import { sections } from '../lib/sections';

const DOCK_AT = 48; // px scrolled before the hero arrow flies to the corner
const PASSED = 80; // a section whose top is above this counts as reached

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => !window.matchMedia('(min-width: 640px)').matches;

// Mobile only: a solid button fixed bottom right that jumps to the next section. Once
// you start scrolling, the hero's down arrow flies into the corner and becomes it, and
// flies back if you return to the top. It hides once there's no section left.
export default function NextSection() {
  const ref = useRef(null);
  const loaded = useRef(false);
  const [docked, setDocked] = useState(false);
  const [shown, setShown] = useState(false);
  const [next, setNext] = useState(sections[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setDocked(window.scrollY > DOCK_AT);
      setNext(
        sections.find(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) > PASSED) ?? null,
      );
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
  }, []);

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

  const visible = shown && next;
  return (
    <a
      ref={ref}
      href={next ? `#${next.id}` : '#'}
      inert={!visible}
      className={`no-print fixed right-3 bottom-3 z-40 flex size-10 items-center justify-center rounded-[9px] bg-ink text-xl text-paper transition-opacity sm:hidden ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <span className="sr-only">Next section: {next?.label}</span>
      <span aria-hidden="true">↓</span>
    </a>
  );
}
