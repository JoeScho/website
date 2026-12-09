'use client';

// Solid like the home logo and the controls. Scrolls to the top and clears any #section.
export default function BackToTop() {
  const onClick = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-10 items-center gap-2 rounded-[9px] bg-ink px-4 text-sm font-semibold text-paper transition hover:opacity-90"
    >
      <span aria-hidden="true" className="transition group-hover:-translate-y-0.5 motion-reduce:transition-none">
        ↑
      </span>
      Back to top
    </button>
  );
}
