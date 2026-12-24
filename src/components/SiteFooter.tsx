import { DISCLAIMER, OFFICE, PENDING } from "@/lib/site";
import styles from "./SiteFooter.module.css";

/* Wording from the content document. Do not add to it. */
export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.brand}>EZRA</p>
        </div>

        <address className={styles.address}>
          <span>{OFFICE.name}</span>
          {OFFICE.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>

        {/* Email and phone are not in the PDF footer; they are the contact page's
            placeholders, shown here at Isabella's request. */}
        <p className={styles.address}>
          <span>
            <span className="placeholder">{PENDING.email}</span>
          </span>
          <span>
            <span className="placeholder">{PENDING.phone}</span>
          </span>
        </p>

        <div className={styles.legal}>
          <p>
            Licensed private detective business, District of Columbia. License no.{" "}
            <span className="placeholder">{PENDING.license}</span>
          </p>
          <p>{DISCLAIMER}</p>
        </div>
      </div>
    </footer>
  );
}
