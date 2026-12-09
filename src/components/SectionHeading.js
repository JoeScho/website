export default function SectionHeading({ index, title, children }) {
  return (
    <div className="mb-10 grid gap-3 md:grid-cols-[11rem_1fr] md:gap-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:pt-4">
        {String(index).padStart(2, '0')} / {title}
      </p>
      <div>
        <h2 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">{title}</h2>
        {children && <div className="mt-3 max-w-2xl text-muted">{children}</div>}
      </div>
    </div>
  );
}
