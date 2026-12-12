"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./Custody.module.css";

const STAGES = [
  {
    title: "Intake and scoping",
    body: "A free, confidential 25-minute call to define the question, the parties and the deadline.",
    log: "Question defined",
  },
  {
    title: "Preservation",
    body: "Records are collected and logged with a chain of custody from the first day, so no one can say they were changed.",
    log: "Evidence sealed",
  },
  {
    title: "Analysis",
    body: "Forensic accounting and AI screening, followed by an analyst's review of every single flag.",
    log: "Every flag reviewed",
  },
  {
    title: "Findings report",
    body: "A plain-language report with exhibits, methods and stated limits. Written for a judge, a board or a contracting officer, not for accountants.",
    log: "Report signed",
  },
  {
    title: "Next steps",
    body: "Briefings for counsel, management or regulators, and expert testimony when it is needed.",
    log: "Findings delivered",
  },
];

export default function Custody() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.custody} aria-labelledby="custody-title" data-theme="light">
      <div className={styles.inner}>
        <div className={styles.side}>
          <div className={styles.sideSticky}>
            <p className={styles.eyebrow}>How an engagement runs</p>
            <h2 id="custody-title" className={styles.title}>
              Five stages. Each one on the record.
            </h2>

            <div className={styles.counter} aria-hidden="true">
              <span className={styles.reel} style={{ "--a": active } as CSSProperties}>
                {STAGES.map((_, i) => (
                  <span key={i}>{String(i + 1).padStart(2, "0")}</span>
                ))}
              </span>
              <span className={styles.of}>/05</span>
            </div>

            <ol className={styles.log} aria-hidden="true">
              {STAGES.map((s, i) => (
                <li key={s.log} className={i <= active ? styles.logged : ""}>
                  <span className={styles.tick} />
                  {s.log}
                </li>
              ))}
            </ol>

            <p className={styles.counsel}>
              When you want it, we work at the direction of your counsel, so decisions about
              privilege stay with your attorney.
            </p>
          </div>
        </div>

        <ol className={styles.stages}>
          {STAGES.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={`${styles.stage} ${i === active ? styles.current : ""}`}
            >
              <span className={styles.stageNum}>Stage {i + 1}</span>
              <h3 className={styles.stageTitle}>{s.title}</h3>
              <p className={styles.stageBody}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
