'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion, slide } from '../lib/slide';
import Arrow from './Arrow';

// A closed-by-default area with a full-width row to open it. It's a native <details>,
// so it works before JavaScript loads and screen readers announce it as collapsed,
// and the contents are in the HTML for search engines and AI readers. Once the page
// is interactive, opening and closing slide the height instead of popping.
// openFor: an element id; the area opens when the page's address points at it (#id),
// so links to that element show what's folded inside.
export default function Expandable({ label, className = '', openFor, children }) {
  const details = useRef(null);
  const body = useRef(null);
  const running = useRef(null);

  useEffect(() => {
    if (!openFor) return undefined;
    const check = () => {
      if (window.location.hash === `#${openFor}` && details.current) details.current.open = true;
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, [openFor]);

  const onClick = (event) => {
    const el = details.current;
    const content = body.current;
    if (!el || !content || prefersReducedMotion()) return;
    event.preventDefault();
    slide(content, !el.open, running, {
      show: () => {
        el.open = true;
      },
      hide: () => {
        el.open = false;
      },
    });
  };

  return (
    <details ref={details} className={`group border-y border-line ${className}`}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: <summary> is the native toggle and handles keyboard itself; the click only adds the animation */}
      <summary
        onClick={onClick}
        className="arrow-button flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg [&::-webkit-details-marker]:hidden"
      >
        <span className="font-semibold">{label}</span>
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full text-base transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
        >
          <Arrow direction="down" className="size-[1em]" />
        </span>
      </summary>
      <div ref={body}>{children}</div>
    </details>
  );
}
