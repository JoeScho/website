'use client';

import { OPEN_PALETTE_EVENT } from '../lib/sections';
import ThemeToggle from './ThemeToggle';

// Small fixed cluster, top right: command menu and theme.
export default function Controls() {
  return (
    <div className="no-print fixed right-3 top-3 z-40 flex items-center gap-1 h-10 rounded-full border border-line bg-paper/80 p-[3px] backdrop-blur-md">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
        aria-label="Open command menu"
        className="rounded-full px-3 py-1.5 text-xs text-muted transition hover:bg-paper-raised hover:text-ink"
      >
        <span className="sm:hidden">Menu</span>
        <span className="hidden sm:inline">⌘K</span>
      </button>
      <ThemeToggle />
    </div>
  );
}
