import Link from "next/link";
import Lamp from "@/components/Lamp";
import { CTA } from "@/lib/site";
import styles from "./Hero.module.css";

const CREDENTIALS = ["MS Forensic Accounting", "Certified Fraud Examiner", "CDFM", "PMP"];

export default function Hero() {
  return (
    <section className={styles.hero} data-theme="dark">
      <Lamp />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.tagline}>
          <span className={styles.live} aria-hidden="true" />
          Financial crime investigations · Washington, DC and worldwide
        </p>

        <h1 className={styles.title}>
          <span className={styles.line}>
            <span>Financial crime,</span>
          </span>
          <span className={styles.line}>
            <span>
              traced to its source<b>.</b>
            </span>
          </span>
        </h1>

        <div className={styles.bottom}>
          <p className={styles.lede}>
            EZRA pairs forensic accounting with AI-assisted analysis to investigate fraud, misuse
            of funds and financial misconduct, for attorneys, government contractors and
            corporate leadership.
          </p>
          <div className={styles.actions}>
            <Link href={CTA.href} className={styles.primary}>
              {CTA.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="#services" className={styles.secondary}>
              What we investigate
            </Link>
          </div>
        </div>

        <div className={styles.foot}>
          <ul className={styles.creds} aria-label="Credentials of our principal">
            {CREDENTIALS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
