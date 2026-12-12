import type { ReactNode } from "react";
import Lamp from "./Lamp";
import styles from "./PageHero.module.css";

type Props = {
  eyebrow: string;
  /** A sentence. A closing full stop is set in marker red. */
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
  /** One illustrative object on the desk, shown to the right of the text. */
  exhibit?: ReactNode;
  /** No lamp: just the dark room. */
  plain?: boolean;
};

/** The dark opening of an inner page, lit by the same desk lamp as the homepage. */
export default function PageHero({ eyebrow, title, lede, children, exhibit, plain = false }: Props) {
  const stop = title.endsWith(".");
  const text = stop ? title.slice(0, -1) : title;

  return (
    <section className={`${styles.hero} ${exhibit ? styles.withExhibit : ""} ${plain && !exhibit ? styles.plain : ""}`} data-theme="dark">
      {!plain &&
        (exhibit ? (
          <Lamp at={{ x: 0.74, y: 0.48 }} size={{ x: 0.36, y: 0.56 }} />
        ) : (
          <Lamp at={{ x: 0.78, y: 0.3 }} size={{ x: 0.4, y: 0.62 }} />
        ))}
      {exhibit && <div className={styles.shade} aria-hidden="true" />}

      <div className={styles.inner}>
        {exhibit && (
          <div className={styles.stage} aria-hidden="true">
            {exhibit}
          </div>
        )}
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className={styles.title}>
          <span>
            {text}
            {stop && <b>.</b>}
          </span>
        </h1>
        {lede && <p className={styles.lede}>{lede}</p>}
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </section>
  );
}
