import type { CSSProperties, ReactNode } from "react";

/** Wobbly, slightly overshooting loop, like a pen circling a figure. */
export const RING = "M8 32 C 6 12, 120 4, 192 18 C 214 24, 206 52, 150 57 C 90 62, 14 58, 9 38 C 6 26, 30 12, 64 10";

/** Text circled in red marker. The circle draws when the surrounding <Reveal> scrolls into view. */
export default function Marked({ children, delay = 350 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="marker-ring" style={{ "--ring-delay": `${delay}ms` } as CSSProperties}>
      {children}
      <svg viewBox="0 0 210 64" preserveAspectRatio="none" aria-hidden="true">
        <path d={RING} pathLength={1} />
      </svg>
    </span>
  );
}
