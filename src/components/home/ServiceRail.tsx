"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CTA } from "@/lib/site";
import styles from "./ServiceRail.module.css";

const SERVICES = [
  {
    slug: "forensic-accounting",
    quote: "Invoices from one vendor keep landing just under the approval limit.",
    title: ["Forensic", "accounting"],
    body: "Fraud, embezzlement, kickbacks, false billing and misuse of funds. We reconstruct the transactions, identify who benefited and document each step so it holds up under scrutiny.",
    get: ["Transactions rebuilt from source records", "A loss estimate, and how it was calculated", "Exhibits organized for counsel"],
  },
  {
    slug: "ai-analysis",
    quote: "We have years of ledgers and emails. Nobody can read them all.",
    title: ["AI-assisted", "analysis"],
    body: "Machine learning and language analysis screen ledgers, emails and contracts for patterns a manual review would take months to find. A person checks every flag before it reaches a report.",
    get: ["Anomalies across ledgers and payment files", "Vendors matched to employees and addresses", "Timelines built from mixed sources"],
  },
  {
    slug: "deepfake-verification",
    quote: "Finance wired funds after a call that sounded exactly like our CEO.",
    title: ["Deepfake", "verification"],
    body: "Voice clones, altered documents and synthetic video now show up in payment fraud and litigation. We examine the material, explain what we found and state how confident we are.",
    get: ["A finding on signs of manipulation", "A plain statement of confidence and limits", "Guidance on preserving the originals"],
  },
  {
    slug: "due-diligence",
    quote: "Who really owns the company we are about to sign with?",
    title: ["Due", "diligence"],
    body: "Background research on counterparties, executives and beneficial owners, using public records and open sources, before you sign, invest or settle.",
    get: ["Beneficial owners and related entities", "Litigation, sanctions and adverse media", "Every source cited and dated"],
  },
  {
    slug: "expert-witness",
    quote: "Our case turns on the financial evidence. We need an expert.",
    title: ["Expert", "witness"],
    body: "An independent expert opinion for depositions, hearings, arbitration and trial. The method is disclosed, and the opinion goes no further than the evidence supports.",
    get: ["A written report with method and limits", "Exhibits a judge or jury can follow", "Preparation with counsel"],
  },
];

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

    const update = () => {
      frame = 0;
      if (section.dataset.pinned !== "true") return;
      const top = section.getBoundingClientRect().top;
      const p = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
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
    <section id="services" ref={sectionRef} className={styles.rail} aria-label="What we do" data-theme="dark">
      <div className={styles.sticky}>
        <div ref={trackRef} className={styles.track}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>What we do</p>
            <h2 className={styles.introTitle}>
              Five practice areas. <span>One evidence trail.</span>
            </h2>
            <p className={styles.introBody}>
              Every engagement starts with a clear question, a written scope and a fixed way of
              recording what we find.
            </p>
            <p className={styles.scrollCue} aria-hidden="true">
              Keep scrolling <span>→</span>
            </p>
          </div>

          {SERVICES.map((s, i) => (
            <article key={s.slug} className={styles.panel}>
              <span className={styles.bigNum} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={styles.panelBody}>
                <p className={styles.quote}>“{s.quote}”</p>
                <h3 className={styles.title}>
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </h3>
                <p className={styles.body}>{s.body}</p>
                <ul className={styles.get}>
                  {s.get.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <Link href={`/services#${s.slug}`} className={styles.more}>
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}

          <div className={styles.outro}>
            <p className={styles.outroTitle}>Not sure which one fits?</p>
            <p className={styles.introBody}>
              Most clients are not. Describe the situation on a free 25-minute call and we will
              tell you where we would start.
            </p>
            <Link href={CTA.href} className={styles.outroCta}>
              {CTA.label} <span aria-hidden="true">→</span>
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
