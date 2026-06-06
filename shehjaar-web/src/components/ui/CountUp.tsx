"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number | string;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

/**
 * Animated number counter that triggers when scrolled into view.
 * Handles numeric strings like "80+" by extracting the number part.
 */
export function CountUp({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("0");
  const [started, setStarted] = useState(false);

  // Extract numeric part from string like "80+" or "2005"
  const numericStr = typeof end === "string" ? end.replace(/[^0-9.]/g, "") : String(end);
  const numericEnd = parseFloat(numericStr) || 0;
  const trailingSuffix = typeof end === "string" ? end.replace(/[0-9.]/g, "") : "";

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(String(end));
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [end, started]);

  useEffect(() => {
    if (!started) return;

    const startTime = performance.now();
    const isInteger = Number.isInteger(numericEnd);

    function update(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericEnd;

      setDisplay(
        isInteger ? Math.round(current).toLocaleString() : current.toFixed(1),
      );

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setDisplay(isInteger ? numericEnd.toLocaleString() : numericEnd.toFixed(1));
      }
    }

    requestAnimationFrame(update);
  }, [started, numericEnd, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {trailingSuffix || suffix}
    </span>
  );
}
