import Link from 'next/link';
import { profile } from '../data/profile';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-2xl">{profile.name}</p>
          <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
            {profile.role} · {profile.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SocialLinks />
          <Link
            href="/cv"
            className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-ink hover:bg-ink hover:text-paper"
          >
            CV
          </Link>
        </div>
      </div>
    </footer>
  );
}
