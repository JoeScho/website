'use client';

import WavyOutline from './WavyOutline';

// Same wavy outline as the contact form's send button.
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="group relative grid h-[52px] w-[150px] shrink-0 place-items-center font-semibold text-ink transition-colors hover:text-paper"
    >
      <WavyOutline
        width={150}
        height={52}
        className="fill-paper stroke-accent transition-colors group-hover:fill-accent"
      />
      <span className="relative">Print / Save</span>
    </button>
  );
}
