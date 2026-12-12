import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Bullets, Section, kit } from "@/components/kit";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { OFFICE, PENDING } from "@/lib/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 25-minute consultation with EZRA Forensic Intelligence, or send a few sentences about what you are seeing.",
};

const NEXT = [
  "We reply within one business day to set up your free 25-minute call.",
  "On the call we listen, ask questions and tell you if we can help.",
  "You receive a written scope, an estimate and a timeline. There is no obligation to proceed.",
  "If you proceed, an engagement letter sets the terms, and work begins.",
];

const READY = [
  "A short timeline of events",
  "Names of the people and companies involved",
  "The kinds of records that exist",
  "Your attorney's name, if you have one",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        plain
        eyebrow="Contact"
        title="Book a free consultation."
        lede="Tell us what you are dealing with and how soon you need an answer. We reply within one business day. Your first call is free, takes 25 minutes and is held in English."
      >
        <nav className={kit.jump} aria-label="Ways to reach us">
          <a href="#book">
            <span>1</span>Talk first
          </a>
          <a href="#form">
            <span>2</span>Write first
          </a>
        </nav>
      </PageHero>

      <Section theme="dark" tight id="book" className={styles.anchor}>
        <div className={styles.options}>
          <Reveal className={styles.option}>
            <p className={styles.optionHand}>Talk first</p>
            <h2 className={styles.optionTitle}>Book a free 25-minute call.</h2>
            <p className={styles.optionBody}>
              A confidential call, in English. We listen, ask questions and tell you how we would
              begin. There is no charge and no obligation.
            </p>
            <p className={styles.schedule}>
              <span className="placeholder">{PENDING.scheduling}</span>
            </p>
          </Reveal>
          <Reveal delay={120} className={styles.option}>
            <p className={styles.optionHand}>Write first</p>
            <h2 className={styles.optionTitle}>Send us a few sentences.</h2>
            <p className={styles.optionBody}>
              Use the form below. After a short call to confirm the facts, you receive a written
              scope and estimate.
            </p>
            <a href="#form" className={kit.link}>
              Go to the form <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
        </div>
      </Section>

      <Section theme="light" id="form" className={styles.anchor}>
        <div className={styles.layout}>
          <Reveal>
            <p className={kit.eyebrow}>Request form</p>
            <h2 className={`${kit.title} ${styles.formTitle}`}>Tell us what you are seeing.</h2>
            <ContactForm />
          </Reveal>

          <aside className={styles.aside}>
            <Reveal className={styles.block}>
              <h3 className={kit.label}>Office</h3>
              <address>
                {OFFICE.name}
                {OFFICE.lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
              <p className={styles.muted}>Meetings by appointment.</p>
            </Reveal>

            <Reveal className={styles.block} delay={80}>
              <h3 className={kit.label}>Reach us directly</h3>
              <p>
                <span className="placeholder">{PENDING.email}</span>
              </p>
              <p>
                <span className="placeholder">{PENDING.phone}</span>
              </p>
              <p className={styles.muted}>Eastern Time. International callers welcome.</p>
            </Reveal>

            <Reveal className={styles.block} delay={160}>
              <h3 className={kit.label}>What happens next</h3>
              <ol className={styles.next}>
                {NEXT.map((n, i) => (
                  <li key={n}>
                    <span>{i + 1}</span>
                    {n}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className={styles.block} delay={240}>
              <h3 className={kit.label}>Helpful to have ready</h3>
              <Bullets items={READY} className={styles.ready} />
            </Reveal>
          </aside>
        </div>
      </Section>
    </>
  );
}
