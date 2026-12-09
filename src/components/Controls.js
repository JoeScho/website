'use client';

import { OPEN_PALETTE_EVENT } from '../lib/sections';
import ThemeToggle from './ThemeToggle';

// Small fixed cluster, top right: command menu and theme. Solid and the same
// size and corners as the home logo, which sits opposite it.
export default function Controls() {
  return (
    <div className="no-print fixed right-3 top-3 z-40 flex items-center gap-1 h-10 rounded-[9px] bg-ink p-1 text-paper">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
        aria-label="Open command menu"
        className="h-8 rounded-[6px] px-3 text-xs text-paper/70 transition hover:bg-paper/15 hover:text-paper"
      >
        <span className="sm:hidden">Menu</span>
        <span className="hidden sm:inline">⌘K</span>
      </button>
      <ThemeToggle />
    </div>
  );
}
