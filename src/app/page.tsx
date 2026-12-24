import Link from "next/link";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import ServiceRail from "@/components/home/ServiceRail";
import Shift from "@/components/home/Shift";
import { CTA } from "@/lib/site";
import styles from "./home.module.css";

/*
 * All wording on this page comes from docs/EZRA Forensic Intelligence Website.pdf.
 * Do not reword or add copy. The only agreed change is the call to action:
 * a free 25-minute consultation instead of "Get a quote or book a call".
 */

const CREDENTIALS = [
  "MS Forensic Accounting",
  "Certified Fraud Examiner (CFE)",
  "Certified Defense Financial Manager (CDFM)",
  "Project Management Professional (PMP)",
];

const AUDIENCES = [
  {
    title: "Law firms and litigation counsel",
    body: "Tracing funds, quantifying losses and organizing financial evidence for civil disputes, divorce, estate and fraud matters.",
  },
  {
    title: "Government contractors",
    body: "Internal investigations into billing, cost allocation and compliance concerns before they reach a disclosure decision.",
  },
  {
    title: "Corporate and audit leadership",
    body: "Independent reviews of suspected employee fraud, vendor schemes and control failures, reported to the people who need to know.",
  },
  {
    title: "Nonprofits and grant-makers",
    body: "Reviews of how grant and donor funds were spent, measured against the award terms and the federal cost principles in 2 CFR 200.",
  },
];

const SIGNS = [
  ["Payments just under an approval limit", "Several invoices from one vendor, each a little below the amount that needs a second signature."],
  ["A vendor that matches an employee", "A supplier whose address, phone number or bank account also appears in the personnel file."],
  ["Records that go missing on request", "Receipts, contracts or approvals that cannot be found, arrive late or arrive in a different form each time."],
  ["Statements that do not reconcile", "Reported income, balances or expenses that disagree with the bank statements behind them."],
  ["One person controls the whole process", "The same employee requests, approves and records payments, and never hands the work to anyone else."],
  ["Assets moved before a dispute", "Transfers to relatives, new entities or other countries shortly before a filing, audit or divorce."],
];

const STAGES = [
  ["Intake and scoping", "A confidential call to define the question, the parties and the deadline."],
  ["Preservation", "Records are collected and logged with a chain of custody from the first day."],
  ["Analysis", "Forensic accounting and AI screening, followed by analyst review of every flag."],
  ["Findings report", "A plain-language report with exhibits, methods and stated limits."],
  ["Support for next steps", "Briefings for counsel, management or regulators, and expert testimony when it is needed."],
];

const WHY = [
  [
    "Fifteen years inside financial systems",
    "Our principal has worked in federal financial management, audit readiness and forensic accounting, and has reviewed how organizations account for public money.",
  ],
  [
    "AI that shows its work",
    "Models help us find patterns faster. We record the method, test the result and never present an automated output as a conclusion.",
  ],
  [
    "Reach beyond Washington",
    "We support matters that cross borders, in English and French, with local counsel and licensed partners where the law requires them.",
  ],
];

const QUESTIONS = [
  {
    q: "Do I need an attorney before I call?",
    a: "No. If a lawsuit or regulatory action is likely, we recommend involving counsel early and working at their direction.",
  },
  {
    q: "Is the first call confidential?",
    a: "Yes. We treat what you tell us as confidential and do not contact anyone involved without your approval.",
  },
  {
    q: "How long does an investigation take?",
    a: "It depends on the volume of records, the number of accounts and parties, and any court deadline. You receive a written timeline before work begins.",
  },
  {
    q: "What if I am not sure it is fraud?",
    a: "Many engagements begin as a question. A limited initial review can show whether there is something to pursue.",
  },
];

export default function Home() {
  return (
    <div className={styles.page} data-direction="b">
      {/* ---------- Opening ---------- */}
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <p className={styles.kicker}>Financial crime investigations · Washington, DC and worldwide</p>
              <h1 className={styles.heroTitle}>
                Financial crime,
                <br />
                traced to its source.
              </h1>
              <p className={styles.heroLede}>
                EZRA Forensic Intelligence pairs forensic accounting with AI-assisted analysis to
                investigate fraud, misuse of funds and financial misconduct for attorneys,
                government contractors and corporate leadership.
              </p>
              <div className={styles.actions}>
                <Link href={CTA.href} className={styles.primary}>
                  {CTA.label}
                </Link>
                <Link href="#services" className={styles.secondary}>
                  See our services
                </Link>
              </div>
            </div>
            <div className={styles.heroPhoto} aria-hidden="true">
              <div className={styles.photoFrame}>
                <span>Photograph to come</span>
              </div>
            </div>
          </div>

          <div className={styles.creds}>
            <p className={styles.credsLabel}>Led by a principal holding</p>
            <ul>
              {CREDENTIALS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Who we work with ---------- */}
      <section className={styles.statement}>
        <div className={styles.wrap}>
          <Reveal className={styles.statementHead}>
            <div>
              <p className={styles.kicker}>Who we work with</p>
              <h2 className={styles.statementText}>
                Investigations built for the people who have to act on the findings.
              </h2>
            </div>
            <p className={styles.statementLede}>
              Whether the audience is a judge, an audit committee or a federal contracting officer,
              the work product has to be accurate, documented and easy to follow.
            </p>
          </Reveal>
          <ul className={styles.audiences}>
            {AUDIENCES.map((a) => (
              <Reveal as="li" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ServiceRail />

      {/* ---------- Warning signs ---------- */}
      <Shift className={`${styles.section} ${styles.signsSection}`}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div className={styles.sticky}>
            <p className={styles.kicker}>Warning signs</p>
            <h2 className={styles.title}>Six signs that a quiet question deserves a closer look.</h2>
            <p className={styles.note}>
              A warning sign is not proof. Many have innocent explanations, and an early,
              confidential review is the fastest way to find out which.
            </p>
            <Link href="/resources" className={styles.textLink}>
              See more warning signs and what to do in the first 48 hours →
            </Link>
          </div>
          <ol className={styles.signs}>
            {SIGNS.map(([title, body], i) => (
              <Reveal as="li" key={title}>
                <span className={styles.signNum}>{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Shift>

      {/* ---------- How an engagement runs ---------- */}
      <section className={`${styles.section} ${styles.alt}`}>
        <div className={styles.wrap}>
          <div className={styles.head}>
            <p className={styles.kicker}>How an engagement runs</p>
            <h2 className={styles.title}>Five stages, each one documented.</h2>
            <p className={styles.note}>
              When you want it, we work at the direction of your counsel, so decisions about
              privilege stay with your attorney.
            </p>
          </div>
          <ol className={styles.stages}>
            {STAGES.map(([title, body], i) => (
              <Reveal as="li" key={title}>
                <span className={styles.stageNum}>Stage {i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Why EZRA ---------- */}
      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <p className={styles.kicker}>Why EZRA</p>
            <h2 className={styles.title}>Auditor-grade discipline with modern tools.</h2>
          </div>
          <ul className={styles.why}>
            {WHY.map(([title, body]) => (
              <Reveal as="li" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Common questions ---------- */}
      <section className={`${styles.section} ${styles.alt}`}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <p className={styles.kicker}>Common questions</p>
            <Link href="/faq" className={styles.textLink}>
              Read all questions and answers →
            </Link>
          </div>
          <Faq items={QUESTIONS} name="home-faq" />
        </div>
      </section>

      {/* ---------- Close ---------- */}
      <section className={styles.close}>
        <div className={`${styles.wrap} ${styles.closeInner}`}>
          <div>
            <h2 className={styles.title}>Tell us what you are seeing.</h2>
            <p className={styles.note}>
              The first conversation is confidential. We will tell you plainly whether an
              investigation makes sense and what it would involve.
            </p>
          </div>
          <Link href={CTA.href} className={styles.primary}>
            {CTA.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
