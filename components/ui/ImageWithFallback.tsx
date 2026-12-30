"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src?: string | string[] | null;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackClassName?: string;
  sizes?: string;
  quality?: number;
  priority?: boolean;
};
export function ImageWithFallback({
  src,
  alt,
  className,
  imgClassName,
  fallbackClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  quality,
  priority = false,
}: Props) {
  const candidates = useMemo(
    () => (!src ? [] : Array.isArray(src) ? src.filter(Boolean) : [src]),
    [src],
  );
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const current = candidates[index];
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className={cn("image-fallback h-full w-full", fallbackClassName)}
        role={loaded ? undefined : "img"}
        aria-label={loaded ? undefined : alt}
        aria-hidden={loaded || undefined}
      ></div>
      {current && !failed && (
        <Image
          src={current}
          alt={alt}
          aria-hidden={!loaded}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          className={cn(
            "object-cover transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            if (index < candidates.length - 1) setIndex((value) => value + 1);
            else setFailed(true);
          }}
        />
      )}
    </div>
  );
}
