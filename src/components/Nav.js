import Link from 'next/link';
import { sections } from '../lib/sections';
import ThemeToggle from './ThemeToggle';
import PaletteButton from './PaletteButton';

export default function Nav() {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight" aria-label="Joe Schofield, home">
          JS<span className="text-clay">.</span>
        </Link>
        <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link href={`/#${id}`} className="transition hover:text-ink">{label}</Link>
            </li>
          ))}
          <li>
            <Link href="/cv" className="transition hover:text-ink">CV</Link>
          </li>
        </ul>
        <div className="flex items-center gap-2">
          <PaletteButton />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
