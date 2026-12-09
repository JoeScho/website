'use client';

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-ink px-4 py-2 text-sm text-paper transition hover:opacity-85"
    >
      Print or save as PDF
    </button>
  );
}
