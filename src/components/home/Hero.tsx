import Link from "next/link";
import { CTA } from "@/lib/site";
import styles from "./Hero.module.css";

const FACTS = [
  { term: "Principal", value: "Didier Ngay, MS, CFE, CDFM, PMP" },
  { term: "Experience", value: "15 years in forensic accounting and federal finance" },
  { term: "Languages", value: "Reports in English or French" },
  { term: "First call", value: "Free, confidential, 25 minutes" },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <p className={styles.label}>Financial crime investigations · Washington, DC and worldwide</p>
        <h1 className={styles.title}>Financial crime, traced to its source.</h1>
        <p className={styles.lede}>
          EZRA pairs forensic accounting with AI-assisted analysis to investigate fraud, misuse of
          funds and financial misconduct, for attorneys, government contractors and corporate
          leadership.
        </p>
        <div className={styles.actions}>
          <Link href={CTA.href} className={styles.primary}>
            {CTA.label}
          </Link>
          <Link href="#services" className={styles.secondary}>
            What we investigate
          </Link>
        </div>
      </div>

      <dl className={styles.facts}>
        {FACTS.map((f) => (
          <div key={f.term}>
            <dt>{f.term}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
