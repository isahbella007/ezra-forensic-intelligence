import type { CSSProperties } from "react";
import styles from "./Lamp.module.css";

type Props = {
  /** Centre of the pool of light, as fractions of the section. */
  at?: { x: number; y: number };
  /** Radii of the pool, as fractions of the section. */
  size?: { x: number; y: number };
};

/**
 * A desk lamp in a dark office: one warm pool of light that switches on with a
 * short flicker. Place it inside a positioned, overflow-hidden dark section,
 * before the content.
 */
export default function Lamp({ at = { x: 0.72, y: 0.36 }, size = { x: 0.42, y: 0.5 } }: Props) {
  const vars = {
    "--lx": `${at.x * 100}%`,
    "--ly": `${at.y * 100}%`,
    "--lw": `${size.x * 100}%`,
    "--lh": `${size.y * 100}%`,
  } as CSSProperties;

  return (
    <div className={styles.lamp} style={vars} aria-hidden="true">
      <div className={styles.surface} />
      <div className={styles.pool} />
    </div>
  );
}
