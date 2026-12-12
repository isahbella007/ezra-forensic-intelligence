import type { ReactNode } from "react";
import Lamp from "./Lamp";
import styles from "./PageHero.module.css";

type Props = {
  eyebrow: string;
  /** A sentence. A closing full stop is set in marker red. */
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
};

/** The dark opening of an inner page, lit by the same lamp as the homepage. */
export default function PageHero({ eyebrow, title, lede, children }: Props) {
  const stop = title.endsWith(".");
  const text = stop ? title.slice(0, -1) : title;

  return (
    <section className={styles.hero} data-theme="dark">
      <Lamp source={{ x: 0.86, y: -0.12 }} from={160} to={285} seed={11} />
      <div className={styles.inner}>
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
