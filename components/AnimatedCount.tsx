"use client";

import { useEffect, useRef, useState } from "react";

type Format = "int" | "money";

interface Props {
  target: number;
  format?: Format;
  /** Fallback text shown until in view. */
  initial?: string;
  duration?: number;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function formatValue(v: number, fmt: Format, target: number) {
  if (fmt === "money") {
    if (target >= 1e6) {
      return "$" + (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M+";
    }
    return "$" + Math.round(v / 1e3) + "K";
  }
  return Math.round(v).toString();
}

export default function AnimatedCount({
  target,
  format = "int",
  initial,
  duration = 1600,
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [text, setText] = useState<string>(
    initial ?? formatValue(0, format, target)
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let started = false;
    const observer = new IntersectionObserver(
      (entries, o) => {
        for (const e of entries) {
          if (e.isIntersecting && !started) {
            started = true;
            const start = performance.now();
            const step = (now: number) => {
              const p = Math.min(1, (now - start) / duration);
              setText(formatValue(target * easeOutCubic(p), format, target));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            o.unobserve(node);
          }
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, format, duration]);

  return <span ref={ref}>{text}</span>;
}
