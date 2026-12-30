"use client";

import { useEffect } from "react";

/**
 * Scroll choreography for the public site.
 *
 * Reveal animations are pure CSS scroll-driven (`animation-timeline: view()`),
 * so they never mutate server-rendered DOM and stay progressive: without
 * support or with reduced motion, all content is simply visible.
 * This component tracks the navbar scroll progress and condensed state.
 */
export function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function sync() {
      root.dataset.scrollMotion = motion.matches ? "reduced" : "on";
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = Math.max(
          document.documentElement.scrollHeight - innerHeight,
          1,
        );
        root.style.setProperty(
          "--scroll-progress",
          String(Math.min(1, Math.max(0, scrollY / max))),
        );
        if (scrollY > 24) root.dataset.scrolled = "true";
        else delete root.dataset.scrolled;
      });
    }

    sync();
    onScroll();
    motion.addEventListener("change", sync);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });

    return () => {
      motion.removeEventListener("change", sync);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
