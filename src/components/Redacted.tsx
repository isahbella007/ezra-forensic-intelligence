import type { CSSProperties, ReactNode } from "react";

/**
 * Text hidden under a black redaction bar that lifts away when the
 * surrounding <Reveal> scrolls into view. Styles live in globals.css (.redact).
 */
export default function Redacted({ children, delay = 300 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="redact" style={{ "--redact-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </span>
  );
}
