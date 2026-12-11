'use client';

import { createContext, use, useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, slide } from '../lib/slide';
import Arrow from './Arrow';

const Fold = createContext(null);

// One project: its summary (children) and its demo, folded away until opened. The
// "See it in action" button in the summary's link row opens it, and so does a click or tap
// anywhere else on the summary, apart from its links. The demo is in the HTML while
// folded, and it opens when the address points at the project (#id), so links to a
// project show its demo.
export default function ProjectFold({ id, demo, children }) {
  const [open, setOpen] = useState(false);
  const panel = useRef(null);
  const running = useRef(null);
  const shown = useRef(false); // where the panel is heading, even mid-slide
  const panelId = `${id}-demo`;

  const toggle = useCallback(() => {
    const content = panel.current;
    if (!content) return;
    const opening = !shown.current;
    shown.current = opening;
    setOpen(opening);
    if (prefersReducedMotion()) {
      running.current?.cancel();
      running.current = null;
      content.hidden = !opening;
      return;
    }
    slide(content, opening, running, {
      show: () => {
        content.hidden = false;
      },
      hide: () => {
        content.hidden = true;
      },
    });
  }, []);

  useEffect(() => {
    const check = () => {
      if (window.location.hash !== `#${id}` || !panel.current) return;
      panel.current.hidden = false;
      shown.current = true;
      setOpen(true);
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, [id]);

  // Links and buttons in the summary keep their own job; a drag to select text
  // shouldn't toggle either.
  const onSummaryClick = (event) => {
    if (event.target.closest('a, button')) return;
    if (window.getSelection()?.toString()) return;
    toggle();
  };

  return (
    <Fold value={{ open, toggle, panelId }}>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents lint/a11y/noStaticElementInteractions: a larger target for pointers; keyboard and screen reader users get the See it in action button */}
      <div onClick={onSummaryClick} className="arrow-button cursor-pointer border-b border-line pb-6 md:pb-0">
        {children}
      </div>
      <div ref={panel} id={panelId} hidden>
        {demo}
      </div>
    </Fold>
  );
}

// Sits at the right end of the project's link row and opens or closes its demo.
export function SeeItInAction() {
  const { open, toggle, panelId } = use(Fold);
  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={open}
      aria-controls={panelId}
      className="order-last ml-auto inline-flex items-center gap-2 font-semibold hover:text-accent"
    >
      See it in action
      <span
        aria-hidden="true"
        className={`inline-grid transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
      >
        <Arrow direction="down" className="size-[1em]" />
      </span>
    </button>
  );
}
