'use client';

import { OPEN_PALETTE_EVENT } from '../lib/sections';

export default function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
      aria-label="Open command menu"
      className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:border-ink hover:text-ink"
    >
      <span className="sm:hidden">Menu</span>
      <span className="hidden sm:inline">Jump to</span>
      <kbd className="hidden rounded bg-paper-raised px-1.5 py-0.5 font-mono text-[11px] sm:inline">⌘K</kbd>
    </button>
  );
}
