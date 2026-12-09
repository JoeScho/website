'use client';

import { useEffect, useState } from 'react';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const adjectives = ['awesome', 'fantastic', 'peaceful', 'relaxing', 'exciting', 'chilled'];

const partOfDay = (hour) => {
  if (hour <= 6 || hour >= 21) return 'night';
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
};

const article = (word) => ('aeiou'.includes(word[0]) ? 'an' : 'a');

// The greeting depends on the visitor's clock, so it's filled in after hydration.
// Clicking the adjective picks another one.
export default function Greeting() {
  const [state, setState] = useState(null);

  useEffect(() => {
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      time: partOfDay(now.getHours()),
      day: days[now.getDay()],
      adjective: adjectives[Math.floor(Math.random() * adjectives.length)],
      spins: 0,
    });
  }, []);

  const reroll = () => setState((s) => {
    const others = adjectives.filter((a) => a !== s.adjective);
    return { ...s, adjective: others[Math.floor(Math.random() * others.length)], spins: s.spins + 1 };
  });

  // One line above the name. It reserves two lines on small screens so filling it in
  // after hydration doesn't push the page down.
  return (
    <p className="min-h-[3.5rem] text-lg text-muted sm:min-h-0 sm:text-xl" aria-live="polite">
      <span className="font-semibold text-ink">Good {state?.time ?? 'day'}!</span>
      {state && (
        <>
          {' '}I hope you&apos;re having {article(state.adjective)}{' '}
          <button
            type="button"
            onClick={reroll}
            title="Pick another word"
            className="font-semibold text-ink"
          >
            <span key={state.spins} className="swap-in inline-block underline decoration-accent decoration-wavy decoration-2 underline-offset-[6px]">{state.adjective}</span>
          </button>{' '}
          {state.day}
        </>
      )}
    </p>
  );
}
