'use client';

import { useId } from 'react';

const turn = { right: 0, down: 90, left: 180, up: 270 };

// An arrow drawn as a shaft and a head. Inside an .arrow-button, hovering the button
// turns the shaft into a wave that drifts towards the head, like the greeting's
// underline (see .arrow-wave in globals.css). Strokes stay 2px whatever the size.
export default function Arrow({ direction = 'right', className = '' }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`arrow-glyph ${className}`}>
      <g
        transform={`rotate(${turn[direction]} 12 12)`}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <clipPath id={clip}>
          <rect x="3" y="0" width="15.5" height="24" />
        </clipPath>
        <g clipPath={`url(#${clip})`}>
          {/* Flat until hover, when it grows to full height. A wavelength longer than the
              shaft on the left, so it can slide one wavelength and loop. */}
          <g className="arrow-wave">
            <path
              className="arrow-wave-path"
              d="M-3 12 q 1.5 -2.5 3 0 t 3 0 t 3 0 t 3 0 t 3 0 t 3 0 t 3 0 t 3 0"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </g>
        <path d="M14 7 L19 12 L14 17" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
