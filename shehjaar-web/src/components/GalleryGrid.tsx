"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/lib/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const go = useCallback(
    (n: number) => setActive((i) => (i === null ? i : (i + n + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    // Lock scroll while the lightbox is open
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, go]);

  const current = active === null ? null : images[active];

  return (
    <>
      {/* Masonry via CSS columns */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActive(i)}
            className="group relative block w-full overflow-hidden rounded-2xl shadow-soft transition-shadow hover:shadow-card"
            aria-label={`View ${img.caption ?? "image"}`}
          >
            <Image
              src={img.image_url}
              alt={img.alt_text ?? img.caption ?? "Gallery image"}
              width={800}
              height={i % 3 === 0 ? 1000 : i % 2 === 0 ? 600 : 800}
              sizes="(max-width:768px) 100vw, 33vw"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-brand-700 opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" aria-hidden />
            </span>
            {img.caption && (
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[100] grid animate-fade-in place-items-center bg-stone-950/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption ?? "Image"}
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button className="absolute right-5 top-5 text-white/80 transition-colors hover:text-white" aria-label="Close" onClick={close}>
            <X className="h-8 w-8" />
          </button>
          <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white/90">
            {active! + 1} / {images.length}
          </span>

          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Previous"
                onClick={(e) => { e.stopPropagation(); go(-1); }}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Next"
                onClick={(e) => { e.stopPropagation(); go(1); }}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <figure key={current.id} className="max-h-[85vh] max-w-5xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.image_url}
              alt={current.alt_text ?? current.caption ?? "Gallery image"}
              width={1400}
              height={1000}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            {current.caption && <figcaption className="mt-4 text-center text-white/80">{current.caption}</figcaption>}
          </figure>
        </div>
      )}
    </>
  );
}
