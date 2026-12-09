'use client';

import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { isDark, toggleTheme, THEME_EVENT } from '../lib/theme';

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
      className="grid size-9 place-items-center rounded-full text-muted transition hover:bg-paper-raised hover:text-ink"
    >
      {dark !== null && <FontAwesomeIcon icon={dark ? faSun : faMoon} />}
    </button>
  );
}
