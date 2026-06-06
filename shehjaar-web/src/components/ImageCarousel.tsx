"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const DURATION = 6000;

/**
 * Accessible auto-advancing carousel with a crossfade + Ken Burns zoom and a
 * progress-bar indicator. Pauses on hover/focus and respects the gallery's
 * reduced-motion preference (the CSS layer disables the animations).
 */
export function ImageCarousel({
  images,
  caption,
  className,
}: {
  images: string[];
  caption?: string;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  const go = useCallback((n: number) => setIndex((i) => (i + n + count) % count), [count]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), DURATION);
    return () => clearInterval(t);
  }, [paused, count]);

  if (count === 0) return null;

  return (
    <div
      className={cn("group relative overflow-hidden rounded-4xl shadow-lift", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos from Shehjaar Homes"
    >
      <div className="relative h-[360px] w-full sm:h-[480px]">
        {images.map((src, i) => (
          <div
            key={src + i}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
            aria-hidden={i !== index}
          >
            <Image
              src={src}
              alt={caption ? `${caption} (${i + 1})` : `Shehjaar Homes photo ${i + 1}`}
              fill
              sizes="(max-width:1024px) 100vw, 50vw"
              className={cn("object-cover", i === index && !paused && "animate-ken-burns")}
              priority={i === 0}
            />
          </div>
        ))}
        {/* Warm overlay gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
        {caption && (
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="flex items-center gap-2 font-medium text-white drop-shadow">
              <MapPin className="h-5 w-5 text-accent-300" aria-hidden /> {caption}
            </p>
          </div>
        )}
      </div>

      {count > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-700 opacity-0 shadow-soft backdrop-blur transition-all hover:bg-white group-hover:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-700 opacity-0 shadow-soft backdrop-blur transition-all hover:bg-white group-hover:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Progress-bar indicators */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="h-1.5 w-10 overflow-hidden rounded-full bg-white/40"
              >
                <span
                  className={cn(
                    "block h-full rounded-full bg-white",
                    i === index ? (paused ? "w-full" : "animate-progress-bar") : "w-0",
                  )}
                  style={i === index && !paused ? { animationDuration: `${DURATION}ms` } : undefined}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
