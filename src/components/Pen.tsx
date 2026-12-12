import type { CSSProperties, ReactNode } from "react";
import { RING } from "./Marked";
import p from "./Pen.module.css";

/**
 * Red-pen marks for the hero exhibits. They play on page load in order: give the
 * element (or a parent) a --d delay with markAt() so findings are marked one at a time.
 */
export const markAt = (i: number, start = 1.4, gap = 1.3) =>
  ({ "--d": `${(start + i * gap).toFixed(2)}s` }) as CSSProperties;

/** A figure circled in red pen. */
export function Circled({ children }: { children: ReactNode }) {
  return (
    <span className={p.circled}>
      {children}
      <svg viewBox="0 0 210 64" preserveAspectRatio="none" aria-hidden="true">
        <path d={RING} pathLength={1} />
      </svg>
    </span>
  );
}

/** A handwritten note in the margin, written just after its circle. */
export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`${p.note} ${className}`}>{children}</span>;
}
