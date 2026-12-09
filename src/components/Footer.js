import Link from 'next/link';
import BackToTop from './BackToTop';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="no-print mt-24 bg-paper-raised">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-6 py-12 text-center">
        <BackToTop />
        <SocialLinks className="mt-2" />
        <p className="text-sm text-muted">
          <Link href="/cv" className="underline underline-offset-4 hover:text-ink">
            Printable CV
          </Link>
          {' · '}Press ⌘K to jump around
        </p>
      </div>
    </footer>
  );
}
