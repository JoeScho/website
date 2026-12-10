'use client';

import { useEffect, useRef, useState } from 'react';

// A 👋 that waves once the first time it scrolls into view. Still with reduced motion.
export default function WavingHand() {
  const ref = useRef(null);
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setWaving(true);
        observer.disconnect();
      },
      { threshold: 1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} aria-hidden="true" className={`inline-block origin-[70%_80%] ${waving ? 'wave-hand' : ''}`}>
      👋
    </span>
  );
}
