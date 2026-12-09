'use client';

import { useEffect, useState } from 'react';
import { isDark, THEME_EVENT, toggleTheme } from '../lib/theme';

const Sun = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
  </svg>
);

export default function ThemeToggle() {
  // null until mounted: the server can't know the visitor's theme.
  const [dark, setDark] = useState(null);

  useEffect(() => {
    const sync = () => setDark(isDark());
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid size-8 place-items-center rounded-[6px] text-paper/70 transition hover:bg-paper/15 hover:text-paper"
    >
      {dark !== null && (dark ? <Sun /> : <Moon />)}
    </button>
  );
}
