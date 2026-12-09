'use client';

import { Caveat } from 'next/font/google';
import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

const caveat = Caveat({ subsets: ['latin'], weight: '600' });

// Drawn in the coordinates of a 340 x 300 box: the photo is a circle of radius 92
// centred at (215, 170). LOOPS is a wobbly spiral going round about 2.7 times,
// generated once and pasted in.
const LOOPS =
  'M196.1 71.9C204.4 72.3 231.4 69.4 246.1 74.6C260.8 79.9 273.1 92.7 284.3 103.2C295.5 113.7 305.7 124.3 313.4 137.4C321.1 150.5 331.3 167.1 330.6 181.7C329.9 196.2 319.0 212.7 309.3 224.8C299.7 236.8 286.1 246.5 272.6 254.2C259.2 261.8 243.9 268.3 228.7 270.5C213.5 272.6 196.6 271.3 181.3 267.2C166.1 263.0 147.6 256.8 137.2 245.6C126.8 234.5 121.3 215.6 118.8 200.2C116.3 184.7 120.1 169.0 122.2 153.2C124.3 137.3 124.1 119.0 131.6 105.0C139.0 91.0 153.1 77.0 166.8 69.2C180.4 61.5 198.3 58.4 213.5 58.4C228.8 58.4 245.1 62.4 258.2 69.3C271.3 76.3 281.8 88.2 292.2 100.1C302.5 111.9 315.3 125.0 320.1 140.5C325.0 156.0 326.2 177.4 321.4 192.8C316.7 208.3 302.5 221.3 291.9 233.2C281.2 245.2 270.7 257.0 257.4 264.6C244.0 272.2 227.3 278.6 211.7 279.0C196.0 279.4 177.9 274.5 163.5 266.9C149.2 259.3 134.0 246.8 125.6 233.3C117.3 219.9 115.8 201.7 113.4 186.1C111.0 170.5 108.8 155.2 111.2 139.7C113.5 124.2 117.1 104.5 127.5 93.2C137.8 81.9 157.5 75.6 173.3 71.7C189.2 67.8 206.6 67.8 222.7 69.9C238.8 72.0 255.8 76.5 270.0 84.3C284.2 92.1 297.8 103.7 307.8 116.6C317.9 129.5 329.2 146.3 330.5 161.8C331.9 177.2 323.7 195.5 316.0 209.5C308.3 223.4 296.1 234.1 284.3 245.5C272.6 256.8 260.9 271.5 245.7 277.6C230.6 283.7 209.9 285.0 193.5 282.2C177.2 279.4 160.3 270.6 147.6 260.7C134.9 250.7 122.5 228.8 117.4 222.5';

// From sm up the whole 340 x 300 box is shown, with the note and arrow above-left of the
// photo. On mobile the box is cropped to the loops so the photo can be bigger, and the
// note and arrow hang out to the left, beside the heading.
const LAYOUTS = {
  wide: {
    className: 'hidden sm:block',
    viewBox: '0 0 340 300',
    note: { x: 12, y: 46, size: 34, angle: -8 },
    arrow: 'M58 60C52 92 78 112 114 104',
    head: 'M101.5 100.5L114 104L104.1 112.4',
  },
  narrow: {
    className: 'sm:hidden',
    viewBox: '100 50 240 240',
    note: { x: 4, y: 80, size: 30, angle: -6 },
    arrow: 'M48 92C44 120 66 140 100 138',
    head: 'M88.2 132.6L100 138L88.9 144.8',
  },
};

const stroke = {
  fill: 'none',
  stroke: 'var(--accent)',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  pathLength: 1,
};

function Sketch({ layout, id }) {
  const { className, viewBox, note, arrow, head } = layout;
  return (
    <svg
      viewBox={viewBox}
      overflow="visible"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* Wobble the line a little, then eat into it with fine noise so it reads as graphite. */}
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="3" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="9" result="grain" />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -0.55"
            result="grainAlpha"
          />
          <feComposite in="rough" in2="grainAlpha" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>
        <path d={LOOPS} {...stroke} strokeWidth="2" className="sketch sketch-loops" />
        <text
          x={note.x}
          y={note.y}
          fill="var(--accent)"
          fontSize={note.size}
          transform={`rotate(${note.angle} ${note.x} ${note.y})`}
          style={{ fontFamily: caveat.style.fontFamily }}
          className="sketch-text"
        >
          it&apos;s me!
        </text>
        <path d={arrow} {...stroke} strokeWidth="2.2" className="sketch sketch-arrow" />
        <path d={head} {...stroke} strokeWidth="2.2" className="sketch sketch-head" />
      </g>
    </svg>
  );
}

// Round photo with pencil loops scribbled round it, then "it's me!" written beside it
// and an arrow drawn to it. It plays once, the first time the photo is mostly in view.
// Reduced motion shows it all finished (see globals.css).
export default function Portrait({ src, alt, className = '' }) {
  const ref = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const pencil = `pencil-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The photo's box matches the photo circle in each layout's viewBox.
  return (
    <div ref={ref} className={`relative aspect-square sm:aspect-[34/30] ${drawn ? 'sketch-drawn' : ''} ${className}`}>
      <div className="absolute top-[11.7%] left-[9.6%] h-[76.7%] w-[76.7%] overflow-hidden rounded-full sm:top-[26%] sm:left-[36.2%] sm:h-[61.3%] sm:w-[54.1%]">
        <Image src={src} alt={alt} fill sizes="(min-width: 640px) 190px, 140px" className="object-cover" />
      </div>
      <Sketch layout={LAYOUTS.narrow} id={`${pencil}-narrow`} />
      <Sketch layout={LAYOUTS.wide} id={`${pencil}-wide`} />
    </div>
  );
}
