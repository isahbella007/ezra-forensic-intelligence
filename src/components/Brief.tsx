import Link from "next/link";
import { CTA } from "@/lib/site";
import styles from "./Brief.module.css";

type Props = {
  title?: string;
  placeholder?: string;
};

/**
 * The closing section: one box where visitors describe what they are seeing.
 * Whatever they type is carried into the contact form.
 */
export default function Brief({
  title = "Tell us what you are seeing.",
  placeholder = "A vendor's address matches one of our employees…",
}: Props) {
  return (
    <section className={styles.brief}>
      <div className={styles.inner}>
        <div>
          <p className={styles.label}>Free first consultation · 25 minutes · In English</p>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.note}>
            Confidential. Read by the principal. A reply within one business day.
          </p>
        </div>
        <div>
          <form action="/contact#form" method="get" className={styles.form}>
            <label htmlFor="brief" className={styles.srOnly}>
              Describe what you are seeing
            </label>
            <input
              id="brief"
              name="message"
              className={styles.input}
              placeholder={placeholder}
              autoComplete="off"
            />
            <button type="submit" className={styles.submit}>
              Continue
            </button>
          </form>
          <Link href={CTA.href} className={styles.direct}>
            Or book the call directly <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
