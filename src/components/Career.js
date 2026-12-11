'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { education, experience } from '../data/profile';
import { writing } from '../data/writing';
import { formatDuration, formatMonth, formatRange } from '../lib/dates';
import { skillForTag } from '../lib/skills';
import Arrow from './Arrow';
import { useSkillFilter } from './SkillFilter';

const toIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const toYm = (i) => `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`;

function SkillChip({ name }) {
  const { skill, setSkill } = useSkillFilter();
  const on = skill?.tag === name;
  return (
    <button
      type="button"
      onClick={() => setSkill(on ? null : skillForTag(name))}
      aria-pressed={on}
      className={`rounded-full border px-2.5 py-0.5 text-xs transition ${on ? 'border-accent bg-accent text-paper' : 'border-line text-muted hover:border-ink hover:text-ink'}`}
    >
      {name}
    </button>
  );
}

function RoleDetails({ role }) {
  return (
    <>
      {role.summary && <p className="mt-3 text-lg leading-relaxed">{role.summary}</p>}
      <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted">
        {role.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {writing.some((w) => w.role === role.id) && (
        <p className="mt-4 text-sm text-muted">
          I wrote about this:{' '}
          {writing
            .filter((w) => w.role === role.id)
            .map((w, i) => (
              <span key={w.id}>
                {i > 0 && ' · '}
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4 hover:text-accent"
                >
                  {w.title}
                </a>
              </span>
            ))}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {role.skills.map((s) => (
          <SkillChip key={s} name={s} />
        ))}
      </div>
      {role.earlier && (
        <>
          <h4 className="mt-8 text-xl font-bold tracking-tight">
            {role.earlier.title}{' '}
            <span className="text-base font-normal text-muted">
              · {formatRange(role.earlier.start, role.earlier.end)}
            </span>
          </h4>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted">
            {role.earlier.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {role.earlier.skills.map((s) => (
              <SkillChip key={s} name={s} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

// "Practice Lead since May 2026" for a role that grew out of an earlier title.
const since = (role) => (role.earlier ? ` · ${role.title} since ${formatMonth(role.earlier.end)}` : '');

function RolePanel({ role }) {
  const during = education.find((e) => e.start <= role.start && role.end && role.end <= e.end);
  const duration = formatDuration(role.start, role.end);
  return (
    <>
      <p className="text-sm tabular-nums text-muted">
        {formatRange(role.start, role.end)}
        {duration && ` · ${duration}`}
        {' · '}
        {role.location}
        {since(role)}
      </p>
      <h3 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
        {role.title} <span className="font-normal text-muted">at</span> {role.company}
      </h3>
      {during && (
        <p className="mt-2 text-sm text-muted">
          While studying for a {during.course} at {during.school}.
        </p>
      )}
      <RoleDetails role={role} />
    </>
  );
}

function StudyPanel({ study }) {
  return (
    <>
      <p className="text-sm tabular-nums text-muted">{formatRange(study.start, study.end)}</p>
      <h3 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
        {study.course} <span className="font-normal text-muted">at</span> {study.school}
      </h3>
      <p className="mt-3 text-lg leading-relaxed">{study.detail}</p>
    </>
  );
}

// "2017–2021", "2026" or "2026–now" for the role list.
const yearSpan = (start, end) => {
  const from = start.slice(0, 4);
  const to = end ? end.slice(0, 4) : 'now';
  return from === to ? from : `${from}–${to}`;
};

export default function Career({ title, now }) {
  const { skill, setSkill } = useSkillFilter();
  const min = toIndex(education[0].start);
  const max = toIndex(now);
  const span = max - min;

  const work = experience.map((r) => ({
    ...r,
    s: toIndex(r.start),
    e: r.end ? toIndex(r.end) : max + 1,
  }));
  const study = education.map((e) => ({ ...e, s: toIndex(e.start), e: toIndex(e.end) }));

  const [value, setValue] = useState(max);
  // Where the handle is heading while it animates to a role. The panels and
  // highlight switch to it straight away; the handle catches up.
  const [target, setTarget] = useState(null);
  const valueRef = useRef(max);
  valueRef.current = value;
  const [list, setList] = useState(false);
  const played = useRef(false);
  const frame = useRef(null);
  const trackRef = useRef(null);

  const at = target ?? value;
  const role = work.find((r) => r.s <= at && at < r.e);
  const studying = study.find((e) => e.s <= at && at <= e.e);
  const current = role ?? studying;

  // One panel per role and per course, oldest first.
  const panels = [
    ...work.map((r) => ({ key: r.id, kind: 'role', item: r, s: r.s })),
    ...study.map((e) => ({ key: e.school, kind: 'study', item: e, s: e.s })),
  ].sort((a, b) => a.s - b.s);
  const activeKey = role ? role.id : studying?.school;
  const activeIndex = Math.max(
    0,
    panels.findIndex((p) => p.key === activeKey),
  );

  const panelRefs = useRef({});
  const [height, setHeight] = useState(null);
  useEffect(() => {
    const el = panelRefs.current[activeKey];
    if (!el) return undefined;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeKey]);

  const stops = [...new Set([...work, ...study].map((x) => x.s))].sort((a, b) => a - b);
  const prevStop = [...stops].reverse().find((s) => s < (current?.s ?? at));
  const nextStop = stops.find((s) => s > at);

  const stopPlayback = useCallback(() => {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = null;
  }, []);

  const setByUser = (v) => {
    stopPlayback();
    setTarget(null);
    setValue(v);
  };

  // Arrows and swipes glide the handle to the next role instead of jumping.
  const goTo = (to) => {
    stopPlayback();
    const from = valueRef.current;
    if (from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTarget(null);
      setValue(to);
      return;
    }
    setTarget(to);
    const started = performance.now();
    const duration = 450;
    const step = (t) => {
      const p = Math.min(1, (t - started) / duration);
      const eased = 1 - (1 - p) ** 3;
      setValue(Math.round(from + eased * (to - from)));
      if (p < 1) {
        frame.current = requestAnimationFrame(step);
      } else {
        frame.current = null;
        setTarget(null);
      }
    };
    frame.current = requestAnimationFrame(step);
  };

  // Touch swipe on the panels: the track follows the finger, then settles on the
  // neighbouring role if the swipe went far enough. Vertical scrolling is left to the browser.
  const swipe = useRef(null);
  const [drag, setDrag] = useState(0);
  const onSwipeStart = (event) => {
    if (event.pointerType !== 'touch') return;
    stopPlayback();
    swipe.current = { x: event.clientX, id: event.pointerId };
  };
  const onSwipeMove = (event) => {
    if (swipe.current?.id !== event.pointerId) return;
    const dx = event.clientX - swipe.current.x;
    const blocked = (dx > 0 && prevStop === undefined) || (dx < 0 && nextStop === undefined);
    setDrag(blocked ? dx / 4 : dx);
  };
  const onSwipeEnd = (event) => {
    if (swipe.current?.id !== event.pointerId) return;
    const dx = event.clientX - swipe.current.x;
    swipe.current = null;
    setDrag(0);
    if (event.type === 'pointercancel') return;
    if (dx < -50 && nextStop !== undefined) goTo(nextStop);
    else if (dx > 50 && prevStop !== undefined) goTo(prevStop);
  };

  const arrowClass =
    'arrow-button grid size-11 place-items-center rounded-full border border-line bg-paper-raised text-lg transition enabled:hover:border-ink disabled:opacity-30';

  // The first time the timeline scrolls into view, play through the career once.
  useEffect(() => {
    const el = trackRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || played.current) return;
        played.current = true;
        const started = performance.now();
        const duration = 2600;
        const step = (t) => {
          const p = Math.min(1, (t - started) / duration);
          const eased = 1 - (1 - p) ** 3;
          setValue(Math.round(min + eased * span));
          if (p < 1) frame.current = requestAnimationFrame(step);
        };
        frame.current = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      stopPlayback();
    };
  }, [min, span, stopPlayback]);

  const pct = (i) => `${((i - min) / span) * 100}%`;
  const width = (s, e) => `${((Math.min(e, max + 1) - s) / span) * 100}%`;
  const years = [];
  for (let y = Math.ceil(min / 12); y * 12 <= max; y += 1) years.push(y);

  const valueText = role
    ? `${formatMonth(toYm(value))}: ${role.title} at ${role.company}`
    : `${formatMonth(toYm(value))}: studying at ${studying?.school}`;

  const segmentClass = (item, active) => {
    if (skill && item.skills) {
      return skill.roles.includes(item.id) ? 'bg-accent' : 'bg-ink/10';
    }
    if (skill) return 'bg-ink/10';
    return active ? 'bg-accent' : 'bg-ink/20';
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="display text-4xl sm:text-5xl">{title}</h2>
        <button
          type="button"
          onClick={() => {
            stopPlayback();
            setList((l) => !l);
          }}
          className="text-sm text-muted underline underline-offset-4 hover:text-ink"
        >
          {list ? 'Back to the timeline' : 'Show as a list'}
        </button>
      </div>

      {skill && (
        <p className="mb-6 flex flex-wrap items-center gap-2 text-sm" aria-live="polite">
          Highlighting roles that used <strong>{skill.name}</strong>
          {skill.projects.length > 0 && (
            <span className="text-muted">
              {' · also in '}
              {skill.projects.map((p, i) => (
                <span key={p.id}>
                  {i > 0 && ', '}
                  <a href={`#project-${p.id}`} className="underline underline-offset-4 hover:text-ink">
                    {p.name}
                  </a>
                </span>
              ))}
            </span>
          )}
          <button
            type="button"
            onClick={() => setSkill(null)}
            className="rounded-full border border-line px-2 py-0.5 text-xs text-muted hover:text-ink"
          >
            Clear ✕
          </button>
        </p>
      )}

      {list ? (
        <ol className="space-y-10">
          {experience.map((r) => {
            const dim = skill && !skill.roles.includes(r.id);
            return (
              <li key={r.id} className={dim ? 'opacity-40' : ''}>
                <p className="text-sm tabular-nums text-muted">
                  {formatRange(r.start, r.end)} · {r.location}
                  {since(r)}
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">
                  {r.title} <span className="font-normal text-muted">at</span> {r.company}
                </h3>
                <RoleDetails role={r} />
              </li>
            );
          })}
        </ol>
      ) : (
        <>
          {/* Every role at a glance, newest first; picking one glides the timeline to it.
              Screen readers get the full roles from the list after this one. */}
          <ul
            className="mb-8 grid gap-x-8 sm:grid-flow-col sm:grid-cols-2"
            style={{ gridTemplateRows: `repeat(${Math.ceil(work.length / 2)}, auto)` }}
            aria-label="Jump to a role"
          >
            {work.map((r) => {
              const active = r === role;
              const dim = skill && !skill.roles.includes(r.id);
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => goTo(r.s)}
                    aria-current={active ? 'true' : undefined}
                    className={`flex w-full items-baseline justify-between gap-3 border-b border-line py-2 text-left transition ${dim ? 'opacity-40' : ''} ${active ? 'text-accent' : 'hover:text-accent'}`}
                  >
                    <span>
                      <span className="font-semibold">{r.title}</span>{' '}
                      <span className={active ? '' : 'text-muted'}>{r.company}</span>
                    </span>
                    <span className="shrink-0 text-sm tabular-nums text-muted">{yearSpan(r.start, r.end)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {/* The carousel below shows one role at a time and hides the rest from assistive
              tech, so screen readers and browser agents get every role here as plain text.
              Nothing in it is focusable, so keyboard users don't tab into invisible content. */}
          <ol className="sr-only" aria-label="Every role, newest first">
            {experience.map((r) => (
              <li key={r.id}>
                <p>
                  {r.title} at {r.company}, {formatRange(r.start, r.end)}, {r.location}.
                </p>
                {r.summary && <p>{r.summary}</p>}
                <ul>
                  {r.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p>Skills: {r.skills.join(', ')}.</p>
                {r.earlier && (
                  <>
                    <p>
                      Before that, {r.earlier.title}, {formatRange(r.earlier.start, r.earlier.end)}.
                    </p>
                    <ul>
                      {r.earlier.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p>Skills: {r.earlier.skills.join(', ')}.</p>
                  </>
                )}
              </li>
            ))}
          </ol>
          <div className="sticky top-0 z-20 -mx-6 bg-paper-raised/90 px-6 pb-4 pt-16 backdrop-blur-md">
            <div ref={trackRef} className="relative select-none">
              <div className="relative h-16">
                {/* Work lane */}
                {work.map((r) => (
                  <div
                    key={r.id}
                    className={`absolute top-1 h-8 rounded-md transition-colors duration-300 ${segmentClass(r, r === role)}`}
                    style={{ left: pct(r.s), width: width(r.s, r.e) }}
                    title={`${r.title}, ${r.company}`}
                  />
                ))}
                {/* Study lane */}
                {study.map((e) => (
                  <div
                    key={e.school}
                    className={`absolute bottom-1 h-4 rounded-md transition-colors duration-300 ${skill ? 'bg-ink/10' : !role && e === studying ? 'bg-accent' : 'bg-ink/10'}`}
                    style={{ left: pct(e.s), width: width(e.s, e.e) }}
                    title={`${e.course}, ${e.school}`}
                  />
                ))}
                <input
                  type="range"
                  className="scrubber absolute inset-0"
                  min={min}
                  max={max}
                  step={1}
                  value={value}
                  onChange={(event) => setByUser(Number(event.target.value))}
                  onPointerDown={stopPlayback}
                  aria-label="Career timeline"
                  aria-valuetext={valueText}
                />
              </div>
              <div className="relative mt-2 h-5 text-xs tabular-nums text-muted" aria-hidden="true">
                {years.map((y) => (
                  <span
                    key={y}
                    className={`absolute -translate-x-1/2 ${y % 2 ? 'hidden sm:block' : ''}`}
                    style={{ left: pct(y * 12) }}
                  >
                    {String(y).slice(2).padStart(3, "'")}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={prevStop === undefined}
                onClick={() => goTo(prevStop)}
                className="arrow-button rounded-full border border-line px-3 py-1.5 text-sm transition enabled:hover:border-ink disabled:opacity-30 lg:invisible"
              >
                <Arrow direction="left" className="inline-block size-[1em] align-[-0.15em]" /> Earlier
              </button>
              <p className="text-center text-sm font-semibold tabular-nums">{formatMonth(toYm(value))}</p>
              <button
                type="button"
                disabled={nextStop === undefined}
                onClick={() => goTo(nextStop)}
                className="arrow-button rounded-full border border-line px-3 py-1.5 text-sm transition enabled:hover:border-ink disabled:opacity-30 lg:invisible"
              >
                Later <Arrow direction="right" className="inline-block size-[1em] align-[-0.15em]" />
              </button>
            </div>
          </div>

          {/* Every role is in the HTML, side by side; the track slides to the selected one.
              Panels off screen are inert, and the window takes the height of the one shown. */}
          <div className="relative">
            {/* Desktop arrows sit outside the text column and follow the reader down long roles. */}
            <div className="absolute inset-y-0 -left-20 hidden lg:block">
              <button
                type="button"
                disabled={prevStop === undefined}
                onClick={() => goTo(prevStop)}
                aria-label="Earlier role"
                className={`sticky top-[calc(50vh-1.375rem)] mt-24 ${arrowClass}`}
              >
                <Arrow direction="left" className="size-[1em]" />
              </button>
            </div>
            <div className="absolute inset-y-0 -right-20 hidden lg:block">
              <button
                type="button"
                disabled={nextStop === undefined}
                onClick={() => goTo(nextStop)}
                aria-label="Later role"
                className={`sticky top-[calc(50vh-1.375rem)] mt-24 ${arrowClass}`}
              >
                <Arrow direction="right" className="size-[1em]" />
              </button>
            </div>
            <div
              className="-mx-2 mt-4 touch-pan-y overflow-hidden border-t border-line px-2 transition-[height] duration-300 motion-reduce:transition-none"
              style={height ? { height } : undefined}
              onPointerDown={onSwipeStart}
              onPointerMove={onSwipeMove}
              onPointerUp={onSwipeEnd}
              onPointerCancel={onSwipeEnd}
            >
              <div
                className={`flex items-start gap-6 ${drag ? '' : 'transition-transform duration-500 ease-out motion-reduce:transition-none'}`}
                style={{ transform: `translateX(calc(-${activeIndex} * (100% + 1.5rem) + ${drag}px))` }}
              >
                {panels.map((p) => {
                  const active = p.key === activeKey;
                  return (
                    <article
                      key={p.key}
                      ref={(el) => {
                        panelRefs.current[p.key] = el;
                      }}
                      inert={!active}
                      aria-hidden={!active}
                      className="w-full shrink-0 pb-1 pt-8"
                    >
                      {p.kind === 'role' ? <RolePanel role={p.item} /> : <StudyPanel study={p.item} />}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
