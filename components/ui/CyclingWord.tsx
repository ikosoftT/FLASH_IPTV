"use client";

import { useEffect, useRef, useState } from "react";

/** Smooth vertical slide-cycle through related headline words. */
export function CyclingWord({
  words,
  interval = 2900,
}: {
  words: string[];
  interval?: number;
}) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const active = useRef(0);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || words.length < 2) return;
    let clear = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      const next = (active.current + 1) % words.length;
      setPrevious(active.current);
      active.current = next;
      setCurrent(next);
      clearTimeout(clear);
      clear = window.setTimeout(() => setPrevious(null), 760);
    }, interval);
    return () => {
      clearInterval(timer);
      clearTimeout(clear);
    };
  }, [words.length, interval]);

  return (
    <span className="hero-word-viewport" aria-live="off">
      {previous !== null && (
        <span
          key={`out-${previous}-${current}`}
          className="hero-word hero-word-out"
          aria-hidden="true"
        >
          {words[previous]}
        </span>
      )}
      <span key={`in-${current}`} className="hero-word hero-word-in">
        {words[current]}
      </span>
    </span>
  );
}
