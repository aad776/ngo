"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import type { GalleryImage } from "@/lib/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<GalleryImage | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <button
            key={img.id}
            onClick={() => setActive(img)}
            className="group relative aspect-[3/2] overflow-hidden rounded-2xl"
            aria-label={`View ${img.caption ?? "image"}`}
          >
            <Image
              src={img.image_url}
              alt={img.alt_text ?? img.caption ?? "Gallery image"}
              fill
              sizes="(max-width:768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <span className="absolute inset-0 grid place-items-center bg-brand-700/0 text-white opacity-0 transition group-hover:bg-brand-700/70 group-hover:opacity-100">
              <ZoomIn className="h-10 w-10" aria-hidden />
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption ?? "Image"}
          onClick={() => setActive(null)}
        >
          <button className="absolute right-5 top-5 text-white" aria-label="Close" onClick={() => setActive(null)}>
            <X className="h-8 w-8" />
          </button>
          <figure className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={active.image_url}
              alt={active.alt_text ?? active.caption ?? "Gallery image"}
              width={1200}
              height={800}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            {active.caption && <figcaption className="mt-3 text-center text-white/80">{active.caption}</figcaption>}
          </figure>
        </div>
      )}
    </>
  );
}
