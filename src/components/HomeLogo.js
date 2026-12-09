'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// The favicon's "JS" mark, fixed top left, in the opposite of the theme's colours
// so it stands out in light and dark mode. On the homepage it scrolls back to the top.
export default function HomeLogo() {
  const pathname = usePathname();

  const onClick = (e) => {
    if (pathname !== '/') return;
    e.preventDefault();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    if (window.location.hash) window.history.replaceState(null, '', '/');
  };

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Joe Schofield, home"
      title="Home"
      className="no-print fixed left-3 top-3 z-40 block size-10 overflow-hidden rounded-[9px] bg-ink text-paper transition hover:-rotate-6 motion-reduce:hover:rotate-0"
    >
      <span
        aria-hidden="true"
        className="display absolute -bottom-[0.2rem] right-[0.2rem] text-[1.45rem] leading-none tracking-[-0.03em]"
      >
        JS
      </span>
    </Link>
  );
}
