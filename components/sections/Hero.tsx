"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers3,
  Pause,
  Play,
  Tv,
  MessageCircle,
} from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { BrandMark } from "@/components/ui/BrandMark";
import { CyclingWord } from "@/components/ui/CyclingWord";
import { WaveBackdrop } from "@/components/ui/WaveBackdrop";
import { MovieRail, type Film } from "./MovieRail";

export const SLIDE_DURATION = 5200;
const HERO_WORDS = ["Movies.", "Films.", "Cinema.", "Blockbusters."];

function slideOffset(i: number, index: number, count: number) {
  let offset = i - index;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}

export function Hero({ films }: { films: Film[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [railHover, setRailHover] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = films.length;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    const visibility = () => setHidden(document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const goTo = useCallback(
    (next: number) => {
      if (count < 2) return;
      const target = ((next % count) + count) % count;
      setDirection(target >= index ? 1 : -1);
      setIndex(target);
    },
    [count, index],
  );

  useEffect(() => {
    if (paused || railHover || reduced || hidden || count < 2) return;
    const timer = setTimeout(() => goTo(index + 1), SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [paused, railHover, reduced, hidden, index, count, goTo]);

  const autoplayOn = !paused && !railHover && !reduced && !hidden;

  return (
    <>
      <section
        className="site-hero iptv-hero site-container"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
        }}
      >
        <WaveBackdrop />
        <div className="site-hero-content">
          <h1 className="hero-enter" style={{ animationDelay: "120ms" }}>
            <span className="hero-h1-brand">
              <BrandMark className="hero-h1-mark" /> FLASH 4K IPTV
            </span>{" "}
            <br />
            <CyclingWord words={HERO_WORDS} />{" "}
            <br />
            <span className="hero-h1-categories">Series. Live TV.</span>
          </h1>
          <p className="hero-enter" style={{ animationDelay: "220ms" }}>
            Stream on your Smart TV, Fire Stick, phone or laptop. Choose a plan
            for up to three screens.
          </p>
          <div
            className="site-hero-buttons hero-enter"
            style={{ animationDelay: "310ms" }}
          >
            <Link href="/free-trial" className="site-button light">
              <Tv size={16} strokeWidth={1.9} aria-hidden="true" />
              Start free trial
            </Link>
            <Link href="/pricing" className="site-button text">
              <Layers3 size={16} strokeWidth={1.9} aria-hidden="true" />
              View plans
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="site-hero-art hero-enter" style={{ animationDelay: "180ms" }}>
          <div className="podium-waves" aria-hidden="true" key={index}>
            <i />
            <i />
            <i />
          </div>
          <div className="broadcast-plinth" aria-hidden="true">
            <i />
            <span className="podium-glow" />
          </div>
          <div className="hero-slide-deck" data-direction={direction}>
            {films.map((item, i) => {
              const offset = slideOffset(i, index, count);
              return (
                <a
                  key={item.url}
                  className="site-screen film-screen hero-slide"
                  href={whatsappUrl(
                    "Hi Flash 4K, is " + item.title + " available in my region?",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-offset={offset}
                  aria-hidden={i !== index}
                  tabIndex={i === index ? 0 : -1}
                >
                  <Image
                    src={item.cover}
                    alt=""
                    fill
                    priority={i < 2}
                    unoptimized
                    sizes="(max-width: 850px) 90vw, 45vw"
                  />
                  <div className="film-caption">
                    <h2>{item.title}</h2>
                    <span>
                      <MessageCircle size={16} /> Ask about availability
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
          <div className="hero-slide-chrome">
            <div className="hero-slide-count">
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <i />
              <span>{String(count).padStart(2, "0")}</span>
            </div>
            <div className="hero-slide-controls">
              <button
                type="button"
                aria-label="Previous featured movie"
                onClick={() => goTo(index - 1)}
                disabled={count < 2}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label={
                  paused ? "Play featured slideshow" : "Pause featured slideshow"
                }
                onClick={() => setPaused((value) => !value)}
                disabled={count < 2 || reduced}
              >
                {paused ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                aria-label="Next featured movie"
                onClick={() => goTo(index + 1)}
                disabled={count < 2}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          {count > 1 && !reduced && (
            <div className="hero-slide-progress" aria-hidden="true">
              <span
                key={`${index}-${autoplayOn}`}
                style={{
                  animationDuration: `${SLIDE_DURATION}ms`,
                  animationPlayState: autoplayOn ? "running" : "paused",
                }}
              />
            </div>
          )}
        </div>
      </section>
      <MovieRail
        films={films}
        index={index}
        select={goTo}
        paused={paused}
        onTogglePause={() => setPaused((value) => !value)}
        reduced={reduced}
        autoplayOn={autoplayOn}
        duration={SLIDE_DURATION}
        onHoverChange={setRailHover}
      />
    </>
  );
}
