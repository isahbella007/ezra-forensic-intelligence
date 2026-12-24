"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./ServiceRail.module.css";

// Wording from the content document. Do not edit.
const SERVICES = [
  {
    slug: "forensic-accounting",
    title: "Forensic accounting investigations",
    body: "Fraud, embezzlement, kickbacks, false billing and misuse of funds. We reconstruct the transactions, identify who benefited and document each step so it holds up under scrutiny.",
  },
  {
    slug: "ai-analysis",
    title: "AI-assisted evidence analysis",
    body: "Machine learning and language analysis screen ledgers, emails and contracts for patterns a manual review would take months to find. Every finding is checked by a person before it appears in a report.",
  },
  {
    slug: "deepfake-verification",
    title: "Deepfake and digital media verification",
    body: "Voice clones, altered documents and synthetic video now show up in payment fraud and litigation. We examine the material, explain what we found and state how confident we are.",
  },
  {
    slug: "due-diligence",
    title: "Due diligence and open-source intelligence",
    body: "Background research on counterparties, executives and beneficial owners, using public records and open sources, before you sign, invest or settle.",
  },
  {
    slug: "expert-witness",
    title: "Expert witness testimony",
    body: "When a case turns on financial evidence, we provide an independent expert opinion for depositions, hearings, arbitration and trial. The opinion rests on the records, the method is disclosed and it goes no further than the evidence supports.",
  },
];

const ROMAN = ["I", "II", "III", "IV", "V"];

/**
 * Practice areas that slide sideways while the page scrolls down.
 * On narrow screens, or with reduced motion, they simply stack.
 */
export default function ServiceRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const wide = window.matchMedia("(min-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (section.dataset.pinned !== "true") return;
      const top = section.getBoundingClientRect().top;
      const p = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };

    const measure = () => {
      const pinned = wide.matches && !reduce.matches;
      section.dataset.pinned = String(pinned);
      if (!pinned) {
        section.style.height = "";
        track.style.transform = "";
        return;
      }
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${distance + window.innerHeight}px`;
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section id="services" ref={sectionRef} className={styles.rail} aria-label="Practice areas">
      <div className={styles.sticky}>
        <div ref={trackRef} className={styles.track}>
          <div className={styles.intro}>
            <p className={styles.kicker}>What we do</p>
            <h2 className={styles.introTitle}>Five practice areas, one evidence trail.</h2>
            <p className={styles.cue} aria-hidden="true">
              <span>→</span>
            </p>
          </div>

          {SERVICES.map((s, i) => (
            <article key={s.slug} className={styles.panel}>
              <span className={styles.numeral} aria-hidden="true">
                {ROMAN[i]}
              </span>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.body}>{s.body}</p>
            </article>
          ))}

          <div className={styles.outro}>
            <Link href="/services" className={styles.more}>
              Read the full service descriptions <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className={styles.progress} aria-hidden="true">
          <span ref={barRef} />
        </div>
      </div>
    </section>
  );
}
