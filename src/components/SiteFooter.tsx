import Link from "next/link";
import { CTA, DISCLAIMER, NAV, OFFICE, PENDING } from "@/lib/site";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer} data-theme="dark">
      <div className={styles.top}>
        <div>
          <p className={styles.label}>Office</p>
          <address className={styles.address}>
            {OFFICE.name}
            {OFFICE.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span className={styles.dim}>Meetings by appointment</span>
          </address>
        </div>

        <div>
          <p className={styles.label}>Direct</p>
          <p className={styles.address}>
            <span className="placeholder">{PENDING.email}</span>
            <span className="placeholder">{PENDING.phone}</span>
            <span className={styles.dim}>Eastern Time</span>
          </p>
        </div>

        <nav className={styles.nav} aria-label="Footer">
          <p className={styles.label}>Site</p>
          {[...NAV, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.ctaCol}>
          <p className={styles.handNote}>First call is on us.</p>
          <Link href={CTA.href} className={styles.cta}>
            {CTA.label} →
          </Link>
        </div>
      </div>

      <p className={styles.wordmark} aria-hidden="true">
        EZRA
      </p>

      <div className={styles.legal}>
        <p>
          Licensed private detective business, District of Columbia. License no.{" "}
          <span className="placeholder">{PENDING.license}</span>
        </p>
        <p>{DISCLAIMER}</p>
        <p className={styles.copy}>© {OFFICE.name}</p>
      </div>
    </footer>
  );
}
