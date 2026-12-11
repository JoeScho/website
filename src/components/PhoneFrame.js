'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import Arrow from './Arrow';

const INNER_W = 300;
const APP_W = 390;
const APP_H = 844;
const INNER_H = Math.round((INNER_W * APP_H) / APP_W);

// Screenshots you can swipe through, with an optional live demo loaded on request.
export default function PhoneFrame({ name, screenshots = [], demo }) {
  const scroller = useRef(null);
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState(false);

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
          className="relative overflow-hidden rounded-[2.6rem] border-[8px] border-neutral-900 bg-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] dark:border-neutral-700"
          style={{ width: INNER_W + 16, height: INNER_H + 16 }}
        >
          {live ? (
            <iframe
              src={demo.url}
              title={`${name} live demo`}
              width={APP_W}
              height={APP_H}
              className="origin-top-left rounded-[2rem] bg-white"
              style={{ transform: `scale(${INNER_W / APP_W})`, width: APP_W, height: APP_H }}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          ) : screenshots.length > 0 ? (
            <section
              ref={scroller}
              onScroll={onScroll}
              className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto rounded-[2rem]"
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
            <div className="grid h-full place-items-center rounded-[2rem] bg-paper-raised p-8 text-center text-sm text-muted">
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
