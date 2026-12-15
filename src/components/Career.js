'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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

const keyOf = (item) => item.id ?? item.school;
const labelText = (item) => (item.company ? `${item.title} · ${item.company}` : item.school);

// Labels over the track for the selected role and the one under the pointer. Each sits
// centred over its segment (see anchor in Career), kept inside the track; if the two would
// touch they are pushed apart, and if there isn't room side by side the hovered one moves
// up a row.
function TrackLabels({ selected, hovered, anchor }) {
  const layer = useRef(null);
  const selectedRef = useRef(null);
  const hoveredRef = useRef(null);
  const [, setWidth] = useState(0);

  // Re-render on resize so the labels are placed again.
  useEffect(() => {
    const el = layer.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(() => setWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showHover = Boolean(hovered) && hovered !== selected;

  // Positions are written straight to the DOM before paint. It runs after every render
  // because a label's width changes with its text.
  useLayoutEffect(() => {
    const width = layer.current.offsetWidth;
    const gap = 12;
    const place = (el, item) => {
      const w = el.offsetWidth;
      const x = anchor(item) * width;
      return { el, w, x, left: Math.min(Math.max(x - w / 2, 0), width - w), row: 0 };
    };
    const labels = [];
    if (selectedRef.current) labels.push(place(selectedRef.current, selected));
    if (hoveredRef.current) labels.push(place(hoveredRef.current, hovered));
    if (labels.length === 2) {
      const [a, b] = [...labels].sort((p, q) => p.x - q.x);
      const overlap = a.left + a.w + gap - b.left;
      if (a.w + b.w + gap > width) {
        if (overlap > 0) labels[1].row = 1;
      } else if (overlap > 0) {
        a.left -= overlap / 2;
        b.left += overlap / 2;
        const shift = Math.max(0, -a.left) - Math.max(0, b.left + b.w - width);
        a.left += shift;
        b.left += shift;
      }
    }
    for (const l of labels) {
      const raise = l.row * (l.el.offsetHeight + 4);
      // A label appearing for the first time goes straight to its place and fades in;
      // only later moves, when the labels push each other aside, are animated.
      const first = !l.el.dataset.placed;
      if (first) l.el.style.transition = 'none';
      l.el.style.transform = `translate(${l.left}px, ${-raise}px)`;
      if (first) {
        l.el.getBoundingClientRect();
        l.el.style.transition = '';
        l.el.dataset.placed = 'true';
      }
    }
  });

  const text =
    'track-label absolute bottom-0 left-0 whitespace-nowrap text-xs leading-none transition-transform duration-200 ease-out motion-reduce:transition-none';
  return (
    <div
      ref={layer}
      className="pointer-events-none absolute inset-x-0 bottom-full mb-2 h-6 max-sm:hidden"
      aria-hidden="true"
    >
      {selected && (
        <span key={keyOf(selected)} ref={selectedRef} className={`${text} font-semibold text-accent`}>
          {labelText(selected)}
        </span>
      )}
      {showHover && (
        <span key={keyOf(hovered)} ref={hoveredRef} className={`${text} text-ink`}>
          {labelText(hovered)}
        </span>
      )}
    </div>
  );
}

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
  // The role or course under a mouse or pen, on the track or in the role list above it.
  const [hovered, setHovered] = useState(null);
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
    // The list view unmounts the panels, so coming back means watching a new element;
    // a detached one reports a height of 0, which would let the window grow to the tallest role.
    const el = panelRefs.current[activeKey];
    if (list || !el) return undefined;
    const observer = new ResizeObserver(() => setHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeKey, list]);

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

  // The Earlier and Later buttons also bring the section's top back into view, so a reader
  // who has scrolled down a long role starts the next one from the beginning.
  const rootRef = useRef(null);
  const step = (to) => {
    goTo(to);
    const section = rootRef.current?.closest('section') ?? rootRef.current;
    if (!section || section.getBoundingClientRect().top >= 0) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  };

  // The left and right arrow keys step between roles while the section fills the middle of
  // the window. They're left alone in form fields (the scrubber moves by month with them),
  // with modifier keys, and while a dialog such as the command palette is open.
  const keyStep = useRef(null);
  keyStep.current = (key) => {
    const to = key === 'ArrowLeft' ? prevStop : nextStop;
    if (to !== undefined) step(to);
  };
  useEffect(() => {
    if (list) return undefined;
    const onKey = (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (document.querySelector('dialog[open]')) return;
      const box = rootRef.current?.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (!box || box.top > middle || box.bottom < middle) return;
      event.preventDefault();
      keyStep.current(event.key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [list]);

  // Touch swipe on the panels: the track follows the finger, then settles on the
  // neighbouring role if the swipe went far enough. Vertical scrolling is left to the browser.
  // A tap on the left or right half of a panel steps to the earlier or later role, like the
  // arrow buttons, unless it lands on a link or button, or ends a long press to select text.
  const swipe = useRef(null);
  const [drag, setDrag] = useState(0);
  const onSwipeStart = (event) => {
    if (event.pointerType !== 'touch') return;
    stopPlayback();
    swipe.current = { x: event.clientX, y: event.clientY, t: event.timeStamp, id: event.pointerId };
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
    const dy = event.clientY - swipe.current.y;
    const held = event.timeStamp - swipe.current.t;
    swipe.current = null;
    setDrag(0);
    if (event.type === 'pointercancel') return;
    if (dx < -50 && nextStop !== undefined) goTo(nextStop);
    else if (dx > 50 && prevStop !== undefined) goTo(prevStop);
    else if (Math.hypot(dx, dy) < 10 && held < 500 && !event.target.closest('a, button, input')) {
      const rect = event.currentTarget.getBoundingClientRect();
      const left = event.clientX < rect.left + rect.width / 2;
      const to = left ? prevStop : nextStop;
      if (to !== undefined) step(to);
    }
  };

  // Whether the timeline bar has stuck: its start marker has scrolled up past the bar's
  // sticky top, which changes with the screen size, so it's read from the bar each time.
  const barStartRef = useRef(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    // The list view has no bar; switching back mounts a new marker to watch.
    const marker = barStartRef.current;
    const bar = marker?.nextElementSibling;
    if (list || !bar) return undefined;
    const update = () => {
      const top = Number.parseFloat(getComputedStyle(bar).top) || 0;
      setStuck(marker.getBoundingClientRect().top < top + 1);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [list]);

  const stepClass =
    'arrow-button grid size-9 shrink-0 place-items-center rounded-full border border-line text-sm transition enabled:hover:border-ink disabled:opacity-30';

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
  // Where a label is centred, as a fraction of the track's width. A course's label sits over
  // the part of it before any job started, where its bar isn't hidden under a work bar.
  const anchor = (item) => {
    const end = item.company
      ? Math.min(item.e, max + 1)
      : Math.min(item.e, ...work.filter((r) => r.s > item.s).map((r) => r.s));
    return ((item.s + end) / 2 - min) / span;
  };
  // Same rule as the scrubber: work wins over study when they overlap.
  const itemAt = (i) => work.find((r) => r.s <= i && i < r.e) ?? study.find((e) => e.s <= i && i <= e.e) ?? null;
  const onTrackHover = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const i = Math.floor(min + ((event.clientX - rect.left) / rect.width) * span);
    const item = itemAt(Math.min(Math.max(i, min), max));
    setHovered(item ? keyOf(item) : null);
  };
  const width = (s, e) => `${((Math.min(e, max + 1) - s) / span) * 100}%`;
  const years = [];
  for (let y = Math.ceil(min / 12); y * 12 <= max; y += 1) years.push(y);

  const valueText = role
    ? `${formatMonth(toYm(value))}: ${role.title} at ${role.company}`
    : `${formatMonth(toYm(value))}: studying at ${studying?.school}`;

  // Shared by both role lists: jump on click, and show the role on the track on hover.
  const jumpProps = (r) => ({
    onClick: () => goTo(r.s),
    onPointerEnter: (event) => event.pointerType !== 'touch' && setHovered(r.id),
    onPointerLeave: () => setHovered(null),
    'aria-current': r === role ? 'true' : undefined,
  });
  const dimmed = (r) => skill && !skill.roles.includes(r.id);

  // Keep the selected chip in view in the scrolling strip. Only the strip scrolls, never the page.
  const stripRef = useRef(null);
  const roleId = role?.id;
  useEffect(() => {
    const strip = stripRef.current;
    const chip = roleId && strip?.querySelector(`[data-role="${roleId}"]`);
    if (!chip || !strip.offsetParent) return;
    const left = chip.offsetLeft - 24;
    const right = chip.offsetLeft + chip.offsetWidth + 24 - strip.clientWidth;
    if (strip.scrollLeft > left) strip.scrollTo({ left, behavior: 'smooth' });
    else if (strip.scrollLeft < right) strip.scrollTo({ left: right, behavior: 'smooth' });
  }, [roleId]);

  // The segment under the pointer glows in the accent.
  const outline = (item) => (keyOf(item) === hovered && item !== current ? 'track-glow' : '');

  const segmentClass = (item, active) => {
    if (skill && item.skills) {
      return skill.roles.includes(item.id) ? 'bg-accent' : 'bg-ink/10';
    }
    if (skill) return 'bg-ink/10';
    return active ? 'bg-accent' : 'bg-ink/20';
  };

  return (
    <div ref={rootRef} className="relative">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 sm:mb-6">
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
          {/* Every role at a glance; picking one glides the timeline to it.
              Screens wide enough to fit the longest title beside the section get a list in
              the margin (1360px leaves room for a scrollbar), everything else a
              strip of chips that scrolls sideways. Only one is ever displayed. Screen readers
              get the full roles from the list after these. */}
          <nav
            className="absolute inset-y-0 left-full ml-10 hidden w-52 min-[1360px]:block"
            aria-label="Jump to a role"
          >
            <ul className="sticky top-16 border-l border-line">
              {work.map((r) => {
                const active = r === role;
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      {...jumpProps(r)}
                      className={`-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition ${dimmed(r) ? 'opacity-40' : ''} ${active ? 'border-accent text-accent' : 'border-transparent hover:text-accent'}`}
                    >
                      <span className="block whitespace-nowrap font-semibold">{r.title}</span>
                      <span className={`block text-xs tabular-nums ${active ? '' : 'text-muted'}`}>
                        {r.company} · {yearSpan(r.start, r.end)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
          <nav className="-mx-6 mb-2 max-sm:hidden min-[1360px]:hidden" aria-label="Jump to a role">
            <ul
              ref={stripRef}
              className="no-scrollbar relative flex gap-2 overflow-x-auto px-6 py-1 [mask-image:linear-gradient(to_right,transparent,black_1.5rem,black_calc(100%-1.5rem),transparent)]"
            >
              {/* Oldest first, so the chips run the same way as the timeline. */}
              {[...work].reverse().map((r) => {
                const active = r === role;
                return (
                  <li key={r.id} data-role={r.id} className="shrink-0">
                    <button
                      type="button"
                      {...jumpProps(r)}
                      className={`whitespace-nowrap rounded-full border px-3 py-1 text-sm transition ${dimmed(r) ? 'opacity-40' : ''} ${active ? 'border-accent text-accent' : 'border-line hover:border-ink'}`}
                    >
                      <span className="font-semibold">{r.title}</span>{' '}
                      <span className={active ? '' : 'text-muted'}>{r.company}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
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
          {/* Marks where the bar below starts, so it can tell when it has stuck. */}
          <div ref={barStartRef} aria-hidden="true" />
          {/* Below lg the menu sits over the ends of the column, so the bar sticks below it
              instead of padding itself past it, which also keeps it close under the heading.
              Once stuck, a strip of its background (timeline-bar in globals.css) fills in
              above it. From lg the menu is clear of the column and the bar sticks at the top. */}
          <div
            data-stuck={stuck || undefined}
            className="timeline-bar sticky top-10 z-20 -mx-6 bg-paper-raised/90 px-6 pb-3 pt-3 backdrop-blur-md sm:top-14 sm:pt-10 lg:top-0 lg:pt-11"
          >
            <div ref={trackRef} className="relative select-none">
              <TrackLabels
                selected={current}
                hovered={hovered && [...work, ...study].find((x) => keyOf(x) === hovered)}
                anchor={anchor}
              />
              <div className="relative h-12 sm:h-16">
                {/* Work lane */}
                {work.map((r) => (
                  <div
                    key={r.id}
                    className={`absolute top-1 h-6 rounded-md sm:h-8 transition-colors duration-300 ${segmentClass(r, r === role)} ${outline(r)}`}
                    style={{ left: pct(r.s), width: width(r.s, r.e) }}
                    title={`${r.title}, ${r.company}`}
                  />
                ))}
                {/* Study lane */}
                {study.map((e) => (
                  <div
                    key={e.school}
                    className={`absolute bottom-1 h-3 rounded-md sm:h-4 transition-colors duration-300 ${skill ? 'bg-ink/10' : !role && e === studying ? 'bg-accent' : 'bg-ink/10'} ${outline(e)}`}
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
                  onPointerMove={onTrackHover}
                  onPointerLeave={() => setHovered(null)}
                  aria-label="Career timeline"
                  aria-valuetext={valueText}
                />
              </div>
              <div className="relative mt-1 h-5 text-xs tabular-nums text-muted sm:mt-2" aria-hidden="true">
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

            {/* The arrows sit at the edges with the month between them. On phones the role's
                name joins the month, standing in for the chips and the label over the track,
                which phones don't show. */}
            <div className="mt-2 flex items-center justify-between gap-3 sm:mt-3">
              <button
                type="button"
                disabled={prevStop === undefined}
                onClick={() => step(prevStop)}
                aria-label="Earlier role"
                className={stepClass}
              >
                <Arrow direction="left" className="size-[1em]" />
              </button>
              <p className="min-w-0 text-center text-sm tabular-nums">
                {current && (
                  <span className="block truncate font-semibold text-accent sm:hidden">{labelText(current)}</span>
                )}
                <span className="block font-semibold max-sm:text-xs max-sm:font-normal max-sm:text-muted">
                  {formatMonth(toYm(value))}
                </span>
              </p>
              <button
                type="button"
                disabled={nextStop === undefined}
                onClick={() => step(nextStop)}
                aria-label="Later role"
                className={stepClass}
              >
                <Arrow direction="right" className="size-[1em]" />
              </button>
            </div>
          </div>

          {/* Every role is in the HTML, side by side; the track slides to the selected one.
              Panels off screen are inert, and the window takes the height of the one shown. */}
          <div className="relative">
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
                      className="w-full shrink-0 pb-1 pt-6 sm:pt-8"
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
