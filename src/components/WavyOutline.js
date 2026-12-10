'use client';

import { useEffect, useRef } from 'react';

// A pill outline with a calm wavy edge, like the squiggles between projects, sized to a
// width × height box. While its button is hovered or focused the ripples drift round
// the edge, one ripple every 2.5s. Still with reduced motion.
const AMP = 2; // ripple depth either side of the edge
const INSET = 4; // keeps the ripples and stroke inside the box
const SPACING = 20; // roughly the distance between ripples
const POINTS = 180;
const PERIOD = 2500; // ms for the ripples to move one ripple along

function outline(width, height, phase) {
  const r = (height - 2 * INSET) / 2;
  const straight = width - 2 * INSET - 2 * r;
  const perimeter = 2 * straight + 2 * Math.PI * r;
  const ripples = Math.round(perimeter / SPACING);
  const [left, right, mid] = [INSET + r, INSET + r + straight, height / 2];
  const arc = Math.PI * r;

  // Point and outward normal at distance s round the pill, clockwise from top left.
  const at = (s) => {
    if (s < straight) return [left + s, mid - r, 0, -1];
    s -= straight;
    if (s < arc) {
      const a = -Math.PI / 2 + s / r;
      return [right + r * Math.cos(a), mid + r * Math.sin(a), Math.cos(a), Math.sin(a)];
    }
    s -= arc;
    if (s < straight) return [right - s, mid + r, 0, 1];
    s -= straight;
    const a = Math.PI / 2 + s / r;
    return [left + r * Math.cos(a), mid + r * Math.sin(a), Math.cos(a), Math.sin(a)];
  };

  const points = [];
  for (let i = 0; i < POINTS; i += 1) {
    const s = (perimeter * i) / POINTS;
    const [x, y, nx, ny] = at(s);
    const offset = AMP * Math.sin((2 * Math.PI * ripples * s) / perimeter - phase);
    points.push(`${(x + nx * offset).toFixed(1)} ${(y + ny * offset).toFixed(1)}`);
  }
  return `M${points.join(' L')}Z`;
}

export default function WavyOutline({ width, height, className = '' }) {
  const path = useRef(null);

  // Ripple while the button (the svg's parent) is hovered or focused, and stop where it
  // is on leaving, so it never snaps back.
  useEffect(() => {
    const el = path.current;
    const button = el?.closest('svg')?.parentElement;
    if (!el || !button || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let phase = 0;
    let frame = 0;
    let last = 0;
    const step = (t) => {
      phase += ((t - (last || t)) / PERIOD) * 2 * Math.PI;
      last = t;
      el.setAttribute('d', outline(width, height, phase));
      frame = requestAnimationFrame(step);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const events = [
      ['pointerenter', start],
      ['pointerleave', stop],
      ['focus', start],
      ['blur', stop],
    ];
    for (const [name, fn] of events) button.addEventListener(name, fn);
    return () => {
      stop();
      for (const [name, fn] of events) button.removeEventListener(name, fn);
    };
  }, [width, height]);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="absolute inset-0 size-full">
      <path ref={path} d={outline(width, height, 0)} className={className} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
