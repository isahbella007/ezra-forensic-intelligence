import type { ReactNode } from "react";
import Reveal from "./Reveal";
import k from "./kit.module.css";

/* Shared building blocks for the night-desk pages. */

type Theme = "dark" | "light";

export function Section({
  theme,
  children,
  id,
  className = "",
  tight = false,
}: {
  theme: Theme;
  children: ReactNode;
  id?: string;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={`${k.section} ${k[theme]} ${tight ? k.tight : ""} ${className}`}
    >
      {children}
    </section>
  );
}

/** Eyebrow + heading, with an optional lede beside it (split) or under it (stack). */
export function Head({
  eyebrow,
  title,
  lede,
  stack = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  stack?: boolean;
}) {
  return (
    <div className={stack ? k.headStack : k.head}>
      <Reveal>
        <p className={k.eyebrow}>{eyebrow}</p>
        <h2 className={k.title}>{title}</h2>
      </Reveal>
      {lede && (
        <Reveal delay={120}>
          <p className={k.lede}>{lede}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Numbered typographic rows: hand-written number, title, description. */
export function Rows({ items }: { items: { title: ReactNode; body: ReactNode; key?: string }[] }) {
  return (
    <ol className={k.rows}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.key ?? String(i)} delay={Math.min(i, 4) * 70} className={k.row}>
          <span className={k.rowNum}>{i + 1}</span>
          <h3 className={k.rowTitle}>{item.title}</h3>
          <div className={k.rowBody}>{item.body}</div>
        </Reveal>
      ))}
    </ol>
  );
}

/** A plain list with short red marker dashes. */
export function Bullets({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`${k.bullets} ${className}`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export { k as kit };
