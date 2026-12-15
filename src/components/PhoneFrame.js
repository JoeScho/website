'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Arrow from './Arrow';

const INNER_W = 300;
const APP_W = 390;
const APP_H = 844;
const INNER_H = Math.round((INNER_W * APP_H) / APP_W);
const BEZEL = 6;
const FRAME_W = INNER_W + BEZEL * 2;
const FRAME_H = INNER_H + BEZEL * 2;
// Full size where there's room; narrower on small screens, and shorter than the
// browser window (see --demo-height in globals.css). The height follows the width.
const width = `min(${FRAME_W}px, calc(100vw - 48px), calc(var(--demo-height) * ${(FRAME_W / FRAME_H).toFixed(4)}))`;
// Corners round off by 8% of the width, like a current iPhone's screen, so they keep
// their shape as the phone shrinks and don't cut into the app. The frame clips its
// contents, so the screen inside takes the same curve less the bezel.
const frameSize = {
  width,
  aspectRatio: `${FRAME_W} / ${FRAME_H}`,
  borderRadius: `calc(${width} * 0.08 + ${BEZEL}px)`,
};

// --demo-height in globals.css works from the window's height. 100svh should hold still
// as a phone's toolbar shows and hides, but some browsers (Chrome and Firefox on iOS, and
// apps' built-in browsers) let it follow the toolbar, so the phones would resize as you
// scroll. Instead the height is measured once into --stable-vh. On touch screens it's
// measured again only when the width changes, as when the phone turns, so the toolbar and
// keyboard are ignored; with a mouse, any resize counts. Every frame shares one listener.
let frames = 0;
let stopWatching = null;
function watchWindowHeight() {
  frames += 1;
  if (frames > 1) return;
  const root = document.documentElement;
  const touch = window.matchMedia('(pointer: coarse)').matches;
  let lastWidth = 0;
  const measure = () => {
    if (touch && window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    root.style.setProperty('--stable-vh', `${window.innerHeight}px`);
  };
  measure();
  window.addEventListener('resize', measure);
  stopWatching = () => {
    window.removeEventListener('resize', measure);
    root.style.removeProperty('--stable-vh');
  };
}
function unwatchWindowHeight() {
  frames -= 1;
  if (frames === 0) stopWatching?.();
}

// Screenshots you can swipe through, with an optional live demo loaded on request.
export default function PhoneFrame({ name, screenshots = [], demo }) {
  const scroller = useRef(null);
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState(false);
  const frame = useRef(null);
  const [scale, setScale] = useState(INNER_W / APP_W);

  useEffect(() => {
    watchWindowHeight();
    return unwatchWindowHeight;
  }, []);

  // The live app renders at a real phone's size and is shrunk to fill the screen,
  // which changes size with the window. The bezel doesn't shrink, so the screen's
  // shape drifts a little from the phone's; filling it trims a few pixels off a side.
  useEffect(() => {
    const el = frame.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(() => setScale(Math.max(el.clientWidth / APP_W, el.clientHeight / APP_H)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goTo = (i) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  const onScroll = () => {
    const el = scroller.current;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <figure className="flex flex-col items-center">
      <div className="relative">
        <div
          ref={frame}
          className="relative overflow-hidden border-[6px] border-neutral-900 bg-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] dark:border-neutral-700"
          style={frameSize}
        >
          {live ? (
            <iframe
              src={demo.url}
              title={`${name} live demo`}
              width={APP_W}
              height={APP_H}
              className="origin-top-left bg-white"
              style={{ transform: `scale(${scale})`, width: APP_W, height: APP_H }}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          ) : screenshots.length > 0 ? (
            <section
              ref={scroller}
              onScroll={onScroll}
              className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto"
              // Scrollable, so it has to be reachable by keyboard to scroll with the arrow keys.
              // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable
              tabIndex={0}
              aria-label={`${name} screenshots`}
            >
              {screenshots.map((s) => (
                <Image
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  width={APP_W * 2}
                  height={APP_H * 2}
                  sizes={`${INNER_W}px`}
                  className="h-full w-full shrink-0 snap-center object-cover object-top"
                />
              ))}
            </section>
          ) : (
            <div className="grid h-full place-items-center bg-paper-raised p-8 text-center text-sm text-muted">
              Screenshots coming soon
            </div>
          )}
        </div>

        {!live && screenshots.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(Math.max(0, index - 1))}
              disabled={index === 0}
              aria-label="Previous screenshot"
              className="arrow-button absolute -left-14 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper transition enabled:hover:border-ink disabled:opacity-30 md:grid"
            >
              <Arrow direction="left" className="size-[1em]" />
            </button>
            <button
              type="button"
              onClick={() => goTo(Math.min(screenshots.length - 1, index + 1))}
              disabled={index === screenshots.length - 1}
              aria-label="Next screenshot"
              className="arrow-button absolute -right-14 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper transition enabled:hover:border-ink disabled:opacity-30 md:grid"
            >
              <Arrow direction="right" className="size-[1em]" />
            </button>
          </>
        )}
      </div>

      <figcaption className="mt-5 flex flex-col items-center gap-3">
        {(screenshots.length > 1 || demo) && (
          <div className="flex min-h-9 items-center gap-4">
            {screenshots.length > 1 && !live && (
              <div className="flex gap-2">
                {screenshots.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Screenshot ${i + 1} of ${screenshots.length}`}
                    aria-current={i === index}
                    className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-accent' : 'w-2 bg-ink/20 hover:bg-ink/40'}`}
                  />
                ))}
              </div>
            )}
            {demo && (
              <button
                type="button"
                onClick={() => setLive((l) => !l)}
                className="whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                {live ? 'Back to screenshots' : 'Try it live'}
              </button>
            )}
          </div>
        )}
        {screenshots.length > 0 && (
          // Every caption, and the live note, sits in the same grid cell, so the block is always
          // as tall as the longest one and switching never shifts the page.
          <div className="grid max-w-[18rem] text-center text-sm text-muted" aria-live="polite">
            {screenshots.map((s, i) => (
              <p
                key={s.src}
                aria-hidden={live || i !== index}
                className={`col-start-1 row-start-1 transition-opacity duration-200 ${!live && i === index ? 'opacity-100' : 'invisible opacity-0'}`}
              >
                {s.alt}
              </p>
            ))}
            {demo && (
              <p
                aria-hidden={!live}
                className={`col-start-1 row-start-1 transition-opacity duration-200 ${live ? 'opacity-100' : 'invisible opacity-0'}`}
              >
                The real app, running in demo mode. Scroll inside the phone to use it, or open the demo for the
                full-size version.
              </p>
            )}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
