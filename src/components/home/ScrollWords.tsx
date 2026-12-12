"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./ScrollWords.module.css";

/**
 * A sentence whose words light up one by one as it scrolls through the viewport.
 * Words wrapped in *asterisks* light up in the marker colour.
 */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top reaches 85% of the screen, 1 when the bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = (start - r.top) / (start - end + r.height);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <p
      ref={ref}
      className={`${styles.words} ${className}`}
      style={{ "--n": words.length } as CSSProperties}
    >
      {words.map((w, i) => {
        const marked = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        return (
          <span
            key={i}
            className={marked ? styles.marked : undefined}
            style={{ "--i": i } as CSSProperties}
          >
            {clean}{" "}
          </span>
        );
      })}
    </p>
  );
}
