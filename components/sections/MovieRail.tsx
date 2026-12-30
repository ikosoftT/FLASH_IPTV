"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  TrendingUp,
} from "lucide-react";

export type Film = { title: string; genre: string; cover: string; url: string };

export function MovieRail({
  films,
  index,
  select,
  paused,
  onTogglePause,
  reduced,
  autoplayOn,
  duration,
  onHoverChange,
}: {
  films: Film[];
  index: number;
  select: (index: number) => void;
  paused: boolean;
  onTogglePause: () => void;
  reduced: boolean;
  autoplayOn: boolean;
  duration: number;
  onHoverChange: (hover: boolean) => void;
}) {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = row.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (!track || !item) return;
    track.scrollTo({
      left: item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2,
    });
  }, [index]);

  return (
    <section
      className="movie-section site-container"
      aria-label="Trending movies"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onTouchStart={() => onHoverChange(true)}
      onTouchEnd={() => onHoverChange(false)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) onHoverChange(true);
      }}
      onBlur={() => onHoverChange(false)}
    >
      <header data-reveal data-reveal-from="left">
        <h2>
          <TrendingUp />
          Trending movies
        </h2>
        <div className="movie-rail-actions">
          {!reduced && (
            <button
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              onClick={onTogglePause}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
          <button
            aria-label="Previous movie"
            onClick={() => select(index - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next movie"
            onClick={() => select(index + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </header>
      <div className="movie-row" ref={row}>
        {films.map((film, i) => (
          <button
            key={film.url}
            aria-pressed={index === i}
            aria-label={`Show ${film.title}`}
            onClick={() => select(i)}
          >
            <Image
              src={film.cover}
              alt=""
              width={600}
              height={900}
              unoptimized
            />
            <strong>{film.title}</strong>
            {index === i && !reduced && autoplayOn && (
              <i
                className="movie-rail-timer"
                aria-hidden="true"
                style={{ animationDuration: `${duration}ms` }}
              />
            )}
          </button>
        ))}
      </div>
      <a href="https://tv.apple.com/us/charts" target="_blank" rel="noreferrer">
        US Apple TV movie chart ↗
      </a>
    </section>
  );
}
