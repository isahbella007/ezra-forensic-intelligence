import Link from "next/link";
import Brief from "@/components/Brief";
import Faq from "@/components/Faq";
import Custody from "@/components/home/Custody";
import Hero from "@/components/home/Hero";
import ScrollWords from "@/components/home/ScrollWords";
import ServiceRail from "@/components/home/ServiceRail";
import Marked from "@/components/Marked";
import Redacted from "@/components/Redacted";
import Reveal from "@/components/Reveal";
import { FAQS } from "@/lib/site";
import styles from "./home.module.css";

const AUDIENCES = [
  {
    name: "Law firms & litigation counsel",
    body: "Tracing funds, quantifying losses and organizing financial evidence for civil disputes, divorce, estate and fraud matters.",
  },
  {
    name: "Government contractors",
    body: "Internal investigations into billing, cost allocation and compliance concerns before they reach a disclosure decision.",
  },
  {
    name: "Corporate & audit leadership",
    body: "Independent reviews of suspected employee fraud, vendor schemes and control failures, reported to the people who need to know.",
  },
  {
    name: "Nonprofits & grant-makers",
    body: "Reviews of how grant and donor funds were spent, against the award terms and the federal cost principles in 2 CFR 200.",
  },
];

const SIGNS = [
  {
    pre: "Payments just under an",
    mark: "approval limit",
    body: "Several invoices from one vendor, each a little below the amount that needs a second signature.",
  },
  {
    pre: "A vendor that",
    mark: "matches an employee",
    body: "A supplier whose address, phone number or bank account also appears in the personnel file.",
  },
  {
    pre: "Records that",
    mark: "go missing",
    post: "on request",
    body: "Receipts, contracts or approvals that cannot be found, arrive late or arrive in a different form each time.",
  },
  {
    pre: "Statements that",
    mark: "don't reconcile",
    body: "Reported income, balances or expenses that disagree with the bank statements behind them.",
  },
  {
    pre: "One person",
    mark: "controls it all",
    body: "The same employee requests, approves and records payments, and never hands the work to anyone else.",
  },
  {
    pre: "Assets moved",
    mark: "before a dispute",
    body: "Transfers to relatives, new entities or other countries shortly before a filing, audit or divorce.",
  },
];

const FACTS = [
  { value: "15", label: "years in forensic accounting & federal finance" },
  { value: "31", label: "accountants led at USAID, Accra" },
  { value: "6", label: "countries in his regional portfolio" },
  { value: "EN/FR", label: "works in English and French" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* ---------- Who we work with ---------- */}
      <section className={styles.audience} data-theme="dark">
        <ScrollWords
          className={styles.statement}
          text="Whether the audience is a *judge,* an *audit* *committee* or a *federal* *contracting* *officer,* the work has to be accurate, documented and easy to follow."
        />

        <div className={styles.audienceList}>
          <p className={styles.eyebrow}>Who we work with</p>
          <ol>
            {AUDIENCES.map((a, i) => (
              <Reveal as="li" key={a.name} delay={i * 80} className={styles.audienceRow}>
                <span className={styles.audienceNum}>{i + 1}</span>
                <h3 className={styles.audienceName}>{a.name}</h3>
                <p className={styles.audienceBody}>{a.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Warning signs ---------- */}
      <section className={styles.signs} data-theme="light">
        <div className={styles.signsHead}>
          <Reveal>
            <p className={styles.eyebrowDark}>Warning signs</p>
            <h2 className={styles.signsTitle}>Six signs a quiet question deserves a closer look.</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className={styles.signsNote}>
              A warning sign is not proof. Many have innocent explanations. An early, confidential
              review is the fastest way to find out which.
            </p>
          </Reveal>
        </div>

        <ol className={styles.signList}>
          {SIGNS.map((s, i) => (
            <Reveal as="li" key={s.mark} className={styles.sign}>
              <span className={styles.signNum}>{i + 1}.</span>
              <p className={styles.signLine}>
                {s.pre} <Marked>{s.mark}</Marked>
                {s.post && ` ${s.post}`}
              </p>
              <p className={styles.signBody}>{s.body}</p>
            </Reveal>
          ))}
        </ol>

        <Link href="/resources" className={styles.darkLink}>
          What to do in the first 48 hours <span aria-hidden="true">→</span>
        </Link>
      </section>

      <ServiceRail />

      <Custody />

      {/* ---------- The principal ---------- */}
      <section className={styles.principal} data-theme="dark">
        <Reveal className={styles.principalTop}>
          <p className={styles.eyebrow}>Who leads the work</p>
          <p className={styles.principalLine}>An investigation firm run by an auditor.</p>
        </Reveal>

        <div className={styles.principalGrid}>
          <Reveal className={styles.photo}>
            <div className={styles.photoFrame}>
              <span>Portrait of Didier Ngay</span>
              <span className={styles.photoNote}>photo to come</span>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className={styles.name}>
                Didier
                <br />
                Ngay
              </h2>
              <p className={styles.role}>
                Founder & Principal · MS Forensic Accounting · CFE · CDFM · PMP
              </p>
              <p className={styles.bio}>
                Fifteen years in forensic accounting and federal financial management. Former
                Regional Deputy Controller at the U.S. Agency for International Development
                mission in Accra, Ghana. Before that: audit readiness for the Department of
                Defense, finance at Amazon, where he built two LLM tools to trace accounting
                entries, and service as an officer in the U.S. Army Reserve.
              </p>
            </Reveal>

            <Reveal as="ul" className={styles.facts}>
              {FACTS.map((f, i) => (
                <li key={f.label}>
                  <span className={styles.factValue}>
                    <Redacted delay={400 + i * 220}>{f.value}</Redacted>
                  </span>
                  <span className={styles.factLabel}>{f.label}</span>
                </li>
              ))}
            </Reveal>

            <Link href="/about" className={styles.lightLink}>
              About Didier and how we work <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Straight answers ---------- */}
      <section className={styles.answers} data-theme="light">
        <Reveal>
          <p className={styles.eyebrowDark}>Before you call</p>
          <h2 className={styles.answersTitle}>Straight answers.</h2>
        </Reveal>
        <div>
          <Faq items={FAQS.slice(0, 5)} name="home-faq" />
          <Link href="/faq" className={styles.darkLink}>
            All questions <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Brief />
    </>
  );
}
