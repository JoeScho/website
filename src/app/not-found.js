import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col justify-center px-5 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-3 font-display text-6xl font-medium tracking-tight">
        Nothing here<span className="text-clay">.</span>
      </h1>
      <p className="mt-4 text-muted">
        Try the{' '}
        <Link href="/" className="text-ink underline underline-offset-4">
          home page
        </Link>
        <span className="hidden sm:inline">, or press ⌘K</span>.
      </p>
    </div>
  );
}
