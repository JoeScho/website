// A short wavy rule, in the accent blue of the greeting's underline, used between
// projects and between recommendations. The wave drifts sideways and its ends fade
// out (see .squiggle in globals.css). Position it with className.
export default function Squiggle({ className = '' }) {
  return (
    <svg viewBox="0 0 72 12" width="72" height="12" aria-hidden="true" className={`squiggle text-accent ${className}`}>
      {/* Longer than the box by a wavelength each side, so it can slide. */}
      <path
        d="M-28 6 q 7 -6 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0 t 14 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
