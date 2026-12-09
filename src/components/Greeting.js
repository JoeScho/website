'use client';

import { useEffect, useState } from 'react';

const partOfDay = (hour) => {
  if (hour < 5 || hour >= 22) return 'Good evening';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

// Uses the visitor's clock, so it is set after hydration rather than at build time.
export default function Greeting() {
  const [text, setText] = useState('Hello');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setText(partOfDay(new Date().getHours()));
  }, []);

  return <span>{text}</span>;
}
