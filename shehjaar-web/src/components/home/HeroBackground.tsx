"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Full-bleed crossfading background for the homepage hero, with a gentle Ken
 * Burns zoom and a warm dark overlay so foreground text stays legible.
 */
export function HeroBackground({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(t);
  }, [count]);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-stone-900">
      {images.map((src, i) => (
        <div
          key={src + i}
          className={cn(
            "absolute inset-0 transition-opacity duration-[2000ms] ease-in-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
          aria-hidden
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            priority={i === 0}
            className={cn("object-cover", i === index && "animate-ken-burns")}
          />
        </div>
      ))}
      {/* Layered warm overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/55 to-stone-950/80" />
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-950/50 via-transparent to-wine-700/20" />
    </div>
  );
}
