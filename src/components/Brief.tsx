import Link from "next/link";
import type { ReactNode } from "react";
import { CTA } from "@/lib/site";
import styles from "./Brief.module.css";

type Props = {
  title?: ReactNode;
  placeholder?: string;
};

/**
 * The closing section: a single box where visitors describe what they are seeing.
 * Whatever they type is carried into the contact form.
 */
export default function Brief({
  title = (
    <>
      Tell us what
      <br />
      you&rsquo;re seeing<b>.</b>
    </>
  ),
  placeholder = "A vendor's address matches one of our employees…",
}: Props) {
  return (
    <section className={styles.brief} data-theme="dark">
      <p className={styles.eyebrow}>Free first consultation · 25 minutes · In English</p>
      <h2 className={styles.title}>{title}</h2>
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
          Start <span aria-hidden="true">→</span>
        </button>
      </form>
      <div className={styles.foot}>
        <p>Confidential. Read by the principal. A reply within one business day.</p>
        <Link href={CTA.href}>Or book the call directly →</Link>
      </div>
    </section>
  );
}
