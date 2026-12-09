'use client';

import Image from 'next/image';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { exeterPhotos as photos } from '../data/exeter';

// Where each photo sits in the stack, from the top card down.
const STACK = ['rotate(-2deg)', 'translate(10px, -8px) rotate(4deg)', 'translate(-10px, -4px) rotate(-6deg)'];

const exeterTime = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);

// Minutes ahead of UTC in Exeter right now (0 in winter, 60 in summer).
const exeterOffset = (date) => {
  const name =
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'shortOffset' })
      .formatToParts(date)
      .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';
  const [, sign, h = '0', m = '0'] = name.match(/GMT(?:([+-])(\d+)(?::(\d+))?)?/) ?? [];
  return (sign === '-' ? -1 : 1) * (Number(h) * 60 + Number(m));
};

const difference = (date) => {
  const minutes = -date.getTimezoneOffset() - exeterOffset(date);
  if (minutes === 0) return 'Same time as you.';
  const hours = Math.abs(minutes) / 60;
  const amount = `${hours} hour${hours === 1 ? '' : 's'}`;
  return minutes > 0 ? `You're ${amount} ahead.` : `You're ${amount} behind.`;
};

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// "Exeter, UK" in the hero. Hovering, focusing the button or tapping it opens a small
// card with a shuffling stack of photos and the local time.
export default function Location({ label }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(null);
  const timer = useRef(null);
  const wrapper = useRef(null);
  const button = useRef(null);
  const panelId = useId();

  const schedule = useCallback((next, delay) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const next = () => setIndex((i) => (i + 1) % photos.length);

  // While open: keep the clock current, shuffle the photos, and close on Escape or an outside tap.
  useEffect(() => {
    if (!open) return undefined;
    const tick = () => setNow(new Date());
    tick();
    const clock = setInterval(tick, 15_000);
    const shuffle = reducedMotion() ? null : setInterval(() => setIndex((i) => (i + 1) % photos.length), 2800);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!wrapper.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      clearInterval(clock);
      clearInterval(shuffle);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const photo = photos[index];

  return (
    // Hover is a mouse-only shortcut; the button inside opens it for keyboard and touch.
    // biome-ignore lint/a11y/noStaticElementInteractions: the button handles keyboard and touch
    <span
      ref={wrapper}
      className="relative inline-block"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') schedule(true, 120);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') schedule(false, 250);
      }}
      onBlur={(e) => {
        if (!wrapper.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          clearTimeout(timer.current);
          setOpen((o) => !o);
        }}
        className="font-semibold underline decoration-accent decoration-dotted decoration-2 underline-offset-[5px] transition hover:decoration-solid"
      >
        {label}
      </button>

      {open && (
        <span
          id={panelId}
          className="absolute left-1/2 top-full z-30 block w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 text-left text-base font-normal"
        >
          <span className="block rounded-2xl border border-line bg-paper-raised p-4 shadow-2xl shadow-black/15 transition duration-200 ease-out starting:-translate-y-1 starting:opacity-0">
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">Exeter, Devon</span>
              <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
                <span
                  className="size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {now ? exeterTime(now) : '--:--'}
              </span>
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="relative mx-auto mt-5 block aspect-[3/2] w-[calc(100%-1.5rem)]"
            >
              {photos.map((p, i) => {
                const pos = (i - index + photos.length) % photos.length;
                return (
                  <span
                    key={p.src}
                    aria-hidden={pos !== 0}
                    className="absolute inset-0 overflow-hidden rounded-md bg-line shadow-lg ring-4 ring-white transition-transform duration-500 ease-out starting:rotate-0 dark:ring-white/90"
                    style={{ zIndex: photos.length - pos, transform: STACK[pos] ?? STACK[STACK.length - 1] }}
                  >
                    <Image src={p.src} alt={p.caption} fill sizes="320px" className="object-cover" />
                  </span>
                );
              })}
            </button>

            <span className="mt-5 block text-sm font-medium" aria-live="polite">
              {photo.caption}
            </span>
            <span className="mt-1 block text-xs text-muted">
              Photo:{' '}
              <a
                href={photo.source}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-ink"
              >
                {photo.author}
              </a>
              ,{' '}
              <a
                href={photo.licence.url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-ink"
              >
                {photo.licence.name}
              </a>
            </span>
            {now && <span className="mt-3 block border-t border-line pt-3 text-xs text-muted">{difference(now)}</span>}
          </span>
        </span>
      )}
    </span>
  );
}
