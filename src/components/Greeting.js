'use client';

import { useEffect, useState } from 'react';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const adjectives = [
  'awesome',
  'fantastic',
  'peaceful',
  'relaxing',
  'exciting',
  'chilled',
  'brilliant',
  'lovely',
  'productive',
  'splendid',
  'cosy',
  'cheerful',
  'wonderful',
  'sunny',
  'calm',
  'marvellous',
  'joyful',
  'excellent',
  'smashing',
  'magnificent',
  'delightful',
  'glorious',
  'tremendous',
  'super',
  'happy',
  'great',
  'fabulous',
  'stellar',
  'cracking',
  'groovy',
];

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 2400;
const GAP_MS = 300;

const partOfDay = (hour) => {
  if (hour <= 6 || hour >= 21) return 'night';
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
};

const article = (word) => ('aeiou'.includes(word[0]) ? 'an' : 'a');

const pickOther = (current) => {
  const others = adjectives.filter((a) => a !== current);
  return others[Math.floor(Math.random() * others.length)];
};

// The greeting depends on the visitor's clock, so it's filled in after hydration.
// The adjective types itself out, waits, backspaces and types another. Clicking it
// skips straight to the next one. With reduced motion it stays put until clicked.
export default function Greeting() {
  const [state, setState] = useState(null);

  useEffect(() => {
    const now = new Date();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = adjectives[Math.floor(Math.random() * adjectives.length)];
    setState({
      time: partOfDay(now.getHours()),
      day: days[now.getDay()],
      target,
      text: reduced ? target : '',
      deleting: false,
      reduced,
    });
  }, []);

  useEffect(() => {
    if (!state || state.reduced) return;
    const { target, text, deleting } = state;
    let step;
    let delay;
    if (!deleting && text.length < target.length) {
      step = (s) => ({ ...s, text: s.target.slice(0, s.text.length + 1) });
      delay = TYPE_MS;
    } else if (!deleting) {
      step = (s) => ({ ...s, deleting: true });
      delay = HOLD_MS;
    } else if (text.length > 0) {
      step = (s) => ({ ...s, text: s.text.slice(0, -1) });
      delay = DELETE_MS;
    } else {
      step = (s) => ({ ...s, target: pickOther(s.target), deleting: false });
      delay = GAP_MS;
    }
    const id = setTimeout(() => setState(step), delay);
    return () => clearTimeout(id);
  }, [state]);

  const next = () =>
    setState((s) => {
      if (s.reduced) {
        const target = pickOther(s.target);
        return { ...s, target, text: target };
      }
      return { ...s, deleting: true };
    });

  // One line above the name. On narrow screens it breaks before the adjective, so the
  // word always starts the second line instead of hopping between lines as it types
  // and deletes; the two lines are reserved so filling it in after hydration doesn't
  // push the page down. Screen readers get the whole word rather than each keystroke.
  return (
    <p className="min-h-12 text-base text-muted sm:min-h-14 sm:text-xl md:min-h-0">
      <span className="font-semibold text-ink">Good {state?.time ?? 'day'}!</span>
      {state && (
        <>
          {' '}
          I hope you&apos;re having {article(state.target)}{' '}
          <br className="md:hidden" />
          <button type="button" onClick={next} title="Pick another word" className="font-semibold text-ink">
            <span className="sr-only">{state.target}</span>
            <span aria-hidden="true">
              <span className="underline decoration-accent decoration-wavy decoration-2 underline-offset-[6px]">
                {state.text}
              </span>
              {!state.reduced && <span className="type-caret" />}
            </span>
          </button>{' '}
          {state.day}
        </>
      )}
    </p>
  );
}
