import type { ReactNode } from "react";
import Reveal from "./Reveal";
import k from "./kit.module.css";

/* Shared building blocks for every page. */

export function Section({
  children,
  id,
  alt = false,
  tight = false,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  /** Light grey background instead of white. */
  alt?: boolean;
  tight?: boolean;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${k.section} ${alt ? k.alt : ""} ${tight ? k.tight : ""} ${className}`}
    >
      <div className={k.container}>{children}</div>
    </section>
  );
}

/** Label + heading, with an optional lede beside it (default) or under it (stack). */
export function Head({
  label,
  title,
  lede,
  stack = false,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  stack?: boolean;
}) {
  return (
    <Reveal className={stack ? k.headStack : k.head}>
      <div>
        <p className={k.label}>{label}</p>
        <h2 className={k.title}>{title}</h2>
      </div>
      {lede && <p className={k.lede}>{lede}</p>}
    </Reveal>
  );
}

/** Numbered rows: number, title, description. */
export function Rows({ items }: { items: { title: ReactNode; body: ReactNode; key?: string }[] }) {
  return (
    <ol className={k.rows}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.key ?? String(i)} className={k.row}>
          <span className={k.rowNum}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className={k.rowTitle}>{item.title}</h3>
          <div className={k.rowBody}>{item.body}</div>
        </Reveal>
      ))}
    </ol>
  );
}

/** A plain list with short rules for markers. */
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
