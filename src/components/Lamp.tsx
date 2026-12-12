"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./Lamp.module.css";

type Props = {
  /** Where the light comes from, as fractions of the section (may sit just outside it). */
  source?: { x: number; y: number };
  /** The fan of rays, in degrees clockwise from straight up. */
  from?: number;
  to?: number;
  /** Changes the pattern of rays. */
  seed?: number;
};

/** Small deterministic random generator, so server and browser draw the same rays. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const WARM = "255, 236, 204";

/** A conic gradient of irregular, soft-edged rays between two angles. */
function rays(seed: number, from: number, to: number, strength: number) {
  const r = rng(seed);
  const stops: string[] = [`transparent ${from}deg`];
  let a = from + r() * 3;
  while (a < to - 2) {
    const w = 1.2 + r() * 5.5;
    const alpha = (0.025 + r() * 0.11) * strength;
    stops.push(
      `transparent ${a.toFixed(2)}deg`,
      `rgba(${WARM}, ${alpha.toFixed(3)}) ${(a + w / 2).toFixed(2)}deg`,
      `transparent ${(a + w).toFixed(2)}deg`,
    );
    a += w + 0.5 + r() * 7;
  }
  stops.push(`transparent ${to}deg`);
  return `conic-gradient(from 0deg at 50% 50%, ${stops.join(", ")})`;
}

/** Dust in the beam: direction (deg) and distance (vmax) from the source. */
function motes(seed: number, from: number, to: number, count: number) {
  const r = rng(seed + 7);
  return Array.from({ length: count }, () => ({
    angle: from + 8 + r() * (to - from - 16),
    dist: 14 + r() * 70,
    size: 1 + r() * 2.2,
    delay: -r() * 20,
    dur: 14 + r() * 16,
  }));
}

/**
 * A single lamp just outside the section. Its rays fan across the whole area,
 * sway slowly, and lean a little toward the visitor's mouse. Place it inside a
 * positioned, overflow-hidden dark section, before the content.
 */
export default function Lamp({ source = { x: 0.84, y: -0.08 }, from = 150, to = 290, seed = 3 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mid = (from + to) / 2;

  useEffect(() => {
    const el = ref.current;
    const area = el?.parentElement;
    if (!el || !area) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let running = false;
    let tilt = 0;
    let target = 0;

    const tick = () => {
      tilt += (target - tilt) * 0.05;
      el.style.setProperty("--tilt", `${tilt.toFixed(3)}deg`);
      frame = requestAnimationFrame(tick);
    };
    const play = () => {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = area.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width * source.x);
      const dy = e.clientY - (r.top + r.height * source.y);
      // Angle of the pointer seen from the lamp, clockwise from straight up.
      const angle = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
      target = Math.max(-7, Math.min(7, (angle - mid) * 0.18));
    };
    const onLeave = () => (target = 0);

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()));
    io.observe(area);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      io.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
    // Settings are fixed for the life of the section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pos = { "--sx": `${source.x * 100}%`, "--sy": `${source.y * 100}%` } as CSSProperties;
  const haze = `conic-gradient(from 0deg at 50% 50%, transparent ${from}deg, rgba(${WARM}, 0.07) ${from + 22}deg, rgba(${WARM}, 0.05) ${to - 30}deg, transparent ${to}deg)`;

  return (
    <div ref={ref} className={styles.lamp} style={pos} aria-hidden="true">
      <div className={styles.fan}>
        <div className={styles.haze} style={{ backgroundImage: haze }} />
        <div className={`${styles.rays} ${styles.slow}`} style={{ backgroundImage: rays(seed, from, to, 1) }} />
        <div className={`${styles.rays} ${styles.fast}`} style={{ backgroundImage: rays(seed * 31 + 5, from, to, 0.7) }} />
        {motes(seed, from, to, 34).map((m, i) => (
          <span
            key={i}
            className={styles.mote}
            style={{ transform: `rotate(${m.angle}deg) translateY(-${m.dist}vmax)` }}
          >
            <i
              style={
                {
                  width: m.size,
                  height: m.size,
                  animationDelay: `${m.delay}s`,
                  animationDuration: `${m.dur}s`,
                } as CSSProperties
              }
            />
          </span>
        ))}
      </div>
      <div className={styles.glow} />
    </div>
  );
}
