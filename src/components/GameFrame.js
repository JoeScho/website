'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import Arrow from './Arrow';

// A landscape screen for a browser game: screenshots you can swipe through, and the
// real game loaded in place on request. Phones get a link instead, since the game
// wants the whole screen turned sideways.
export default function GameFrame({ name, screenshots = [], demo }) {
  const scroller = useRef(null);
  const screen = useRef(null);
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

  const arrow =
    'arrow-button absolute top-1/2 z-10 hidden size-10 sm:grid -translate-y-1/2 place-items-center rounded-[9px] bg-black/55 text-white backdrop-blur transition enabled:hover:bg-black/75 disabled:opacity-0';

  return (
    <figure className="w-full">
      <div
        ref={screen}
        // As wide as the column, unless that would make it taller than the window allows
        // (see --demo-height in globals.css).
        style={{ width: 'min(100%, calc(var(--demo-height) * 16 / 9))' }}
        className="relative mx-auto aspect-video overflow-hidden rounded-2xl border-[6px] border-neutral-900 bg-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] dark:border-neutral-700"
      >
        {live ? (
          <iframe
            src={demo.url}
            title={`${name}, playable`}
            className="size-full bg-black"
            allow="fullscreen; autoplay"
            sandbox="allow-scripts allow-same-origin allow-forms"
            onLoad={(e) => e.currentTarget.focus()}
          />
        ) : (
          <>
            <section
              ref={scroller}
              onScroll={onScroll}
              className="no-scrollbar flex size-full snap-x snap-mandatory overflow-x-auto"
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
                  width={1280}
                  height={720}
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="size-full shrink-0 snap-center object-cover"
                />
              ))}
            </section>
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                  aria-label="Previous screenshot"
                  className={`${arrow} left-3`}
                >
                  <Arrow direction="left" className="size-[1em]" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index + 1)}
                  disabled={index === screenshots.length - 1}
                  aria-label="Next screenshot"
                  className={`${arrow} right-3`}
                >
                  <Arrow direction="right" className="size-[1em]" />
                </button>
              </>
            )}
          </>
        )}
      </div>

      <figcaption className="mt-5 flex flex-col items-center gap-3">
        {screenshots.length > 1 && (
          <div className={`flex gap-2 ${live ? 'invisible' : ''}`}>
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
        {/* Every caption shares one grid cell, so switching never changes the height. */}
        <div className={`grid max-w-xl text-center text-sm text-muted ${live ? 'invisible' : ''}`} aria-live="polite">
          {screenshots.map((s, i) => (
            <p
              key={s.src}
              aria-hidden={i !== index}
              className={`col-start-1 row-start-1 transition-opacity duration-200 ${i === index ? 'opacity-100' : 'invisible opacity-0'}`}
            >
              {s.alt}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setLive((l) => !l)}
            className="hidden rounded-full border border-accent bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90 sm:block"
          >
            {live ? 'Back to screenshots' : 'Play it here'}
          </button>
          {live && (
            <button
              type="button"
              onClick={() => screen.current?.requestFullscreen?.()}
              className="hidden rounded-full border border-line px-5 py-2 text-sm font-semibold transition hover:border-ink sm:block"
            >
              Full screen
            </button>
          )}
          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-accent bg-accent px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90 sm:hidden"
          >
            Play it ↗
          </a>
        </div>
      </figcaption>
    </figure>
  );
}
