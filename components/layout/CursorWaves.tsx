"use client";

import { useEffect, useRef } from "react";

/** Very subtle pointer ripple so the animated podium stays the visual focus. */
export function CursorWaves() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = layer.current?.parentElement;
    const rings = layer.current?.children;
    if (!surface || !rings) return;

    const motion = matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let next = 0;
    let lastTime = -Infinity;
    let lastX = 0;
    let lastY = 0;

    function ripple(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !rings) return;
      const now = performance.now();
      if (
        now - lastTime < 340 ||
        (now - lastTime < 1200 &&
          Math.hypot(event.clientX - lastX, event.clientY - lastY) < 60)
      )
        return;
      lastTime = now;
      lastX = event.clientX;
      lastY = event.clientY;

      const ring = rings[next] as HTMLElement;
      next = (next + 1) % rings.length;
      ring.getAnimations().forEach((animation) => animation.cancel());
      const origin = `translate(${lastX}px, ${lastY}px) translate(-50%, -50%)`;
      ring.animate(
        [
          {
            transform: `${origin} scale(0.2)`,
            opacity: 0.16,
            borderRadius: "48% 52% 52% 48% / 52% 48% 52% 48%",
          },
          {
            transform: `${origin} scale(1.35)`,
            opacity: 0,
            borderRadius: "52% 48% 46% 54% / 48% 54% 52% 46%",
          },
        ],
        {
          duration: 1050,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "none",
        },
      );
    }

    function sync() {
      surface?.removeEventListener("pointermove", ripple);
      if (motion.matches)
        surface?.addEventListener("pointermove", ripple, { passive: true });
      else
        layer.current
          ?.getAnimations({ subtree: true })
          .forEach((animation) => animation.cancel());
    }

    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      surface?.removeEventListener("pointermove", ripple);
    };
  }, []);

  return (
    <div ref={layer} className="cursor-waves" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  );
}
