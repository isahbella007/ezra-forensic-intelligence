"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A section that changes colour while it holds the upper half of the screen.
 * Sets data-on="true" then; the styling lives with the page.
 */
export default function Shift({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.on = String(entry.isIntersecting);
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={className} data-on="false">
      {children}
    </section>
  );
}
