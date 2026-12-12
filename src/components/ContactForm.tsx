"use client";

import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import styles from "./ContactForm.module.css";

const ROLES = [
  "An attorney or law firm",
  "A government contractor",
  "A company or audit committee",
  "A nonprofit or grant-maker",
  "An individual or family",
  "Other",
];

const WANTS = [
  { value: "call", label: "A free 25-minute consultation call" },
  { value: "scope", label: "A written scope and estimate" },
  { value: "unsure", label: "Not sure yet" },
];

const URGENCY = ["As soon as possible", "Within a few weeks", "Within a few months", "No fixed timing"];

export default function ContactForm() {
  const [sent, setSent] = useState<string | null>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Carry over what the visitor typed in the homepage "Tell us what you're seeing" box.
  useEffect(() => {
    const brief = new URLSearchParams(window.location.search).get("message");
    if (brief && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = brief;
    }
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // TODO: send `data` to EZRA (email service or CRM) once one is chosen.
    // Until then this only shows the confirmation and nothing is delivered.
    setSent(String(data.get("name") || "").split(" ")[0] || "there");
  };

  if (sent) {
    return (
      <div className={styles.done} role="status">
        <span className={styles.stamp}>Received</span>
        <h3 className={styles.doneTitle}>Thank you, {sent}.</h3>
        <p>
          We will reply within one business day to set up your free 25-minute call. Please keep
          any records where they are until we agree on a secure way to share them.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className={styles.row}>
        <Field label="Organization or firm" name="organization" autoComplete="organization" />
        <label className={styles.field}>
          <span className={styles.label}>You are contacting us as</span>
          <select name="role" defaultValue="" required>
            <option value="" disabled>
              Choose one
            </option>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.row}>
        <Field label="Countries involved" name="countries" placeholder="e.g. United States, Ghana" />
        <label className={styles.field}>
          <span className={styles.label}>Language for written reports</span>
          <select name="language" defaultValue="English">
            <option>English</option>
            <option>French</option>
          </select>
          <span className={styles.hint}>The first call is held in English.</span>
        </label>
      </div>

      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>What would you like?</legend>
        <div className={styles.choices}>
          {WANTS.map((w, i) => (
            <label key={w.value} className={styles.choice}>
              <input type="radio" name="want" value={w.value} defaultChecked={i === 0} />
              <span>{w.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>How soon do you need help?</span>
          <select name="urgency" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {URGENCY.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Is an attorney already involved?</span>
          <select name="attorney" defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option>Yes</option>
            <option>No</option>
            <option>Not yet, but likely</option>
          </select>
        </label>
      </div>

      <Field
        label="Any deadline we should know about?"
        name="deadline"
        placeholder="A filing date, hearing or audit"
      />

      <label className={styles.field}>
        <span className={styles.label}>What is happening?</span>
        <textarea
          ref={messageRef}
          name="message"
          rows={6}
          required
          placeholder="A few sentences are enough: what you noticed, when, and who is involved."
        />
      </label>

      <p className={styles.warning}>
        Please do not attach evidence or privileged material to this form. We will agree on a
        secure way to share records once we speak.
      </p>

      <button type="submit" className={styles.submit}>
        Send my request <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}

function Field({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label}
        {props.required && <span className={styles.req}> *</span>}
      </span>
      <input type="text" {...props} />
    </label>
  );
}
