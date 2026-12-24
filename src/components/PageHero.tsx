import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

type Props = {
  label: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
};

/** The opening of an inner page: label, heading, a short lede. */
export default function PageHero({ label, title, lede, children }: Props) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.label}>{label}</p>
        <h1 className={styles.title}>{title}</h1>
        {lede && <p className={styles.lede}>{lede}</p>}
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </section>
  );
}
