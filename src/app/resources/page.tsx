import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Brief from "@/components/Brief";
import { Bullets, Head, Section, kit } from "@/components/kit";
import Marked from "@/components/Marked";
import { ResourcesExhibit } from "@/components/Exhibits";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import styles from "./resources.module.css";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Warning signs of financial fraud, the first 48 hours after you suspect it, illustrative engagements and a short glossary.",
};

const SIGN_GROUPS = [
  {
    title: "In a company or contractor",
    items: [
      "Payments clustered just below an approval limit",
      "Vendors with a post office box, or an address shared with an employee",
      "Round-dollar invoices and duplicate payments",
      "Costs charged to a contract that do not match the work performed",
      "An employee who resists taking leave or sharing duties",
    ],
  },
  {
    title: "In a legal dispute or family matter",
    items: [
      "A lifestyle that does not fit the income on paper",
      "Financial statements that disagree with bank records",
      "Transfers to relatives or new companies before a filing",
      "Business value that drops sharply during a divorce or buyout",
      "Accounts or property abroad that are not disclosed",
    ],
  },
  {
    title: "In a nonprofit or grant program",
    items: [
      "Expenses with no receipt, timesheet or approval",
      "Costs the award terms or 2 CFR 200 do not allow",
      "Beneficiary lists that cannot be verified",
      "Subrecipients that submit reports late or in identical form",
      "Funds moved between programs without a record",
    ],
  },
];

const STEPS = [
  {
    title: "Do not confront the person",
    body: "A confrontation gives them time to delete records, move money or build an explanation.",
  },
  {
    title: "Leave the records as they are",
    body: "Do not delete, edit, rename or reorganize files, emails or devices. Pause automatic deletion where you can.",
  },
  {
    title: "Keep the circle small",
    body: "Tell only the people who need to know. Rumors reach the person you are worried about.",
  },
  {
    title: "Write down what you saw",
    body: "Note dates, amounts, names and how you found it, while your memory is fresh.",
  },
  {
    title: "Call your attorney",
    body: "Ask about reporting duties. Government contractors, for example, may have mandatory disclosure obligations under FAR 52.203-13. Also check your insurance policy for notice deadlines.",
  },
  {
    title: "Call us for a confidential assessment",
    body: "Use your free 25-minute call. We will tell you what to preserve, what to collect and whether a deeper investigation makes sense.",
  },
];

const CASES = [
  {
    title: "A vendor who bills too much",
    situation:
      "A government contractor's controller notices invoices from one subcontractor that rise every quarter while the work stays the same.",
    work: "We screen two years of payments, match the subcontractor to employee and officer records, review contract terms and test the billed hours against delivery records.",
    receive:
      "A report on what was billed, what was supported and what was not, with a loss estimate and exhibits for counsel deciding on disclosure.",
  },
  {
    title: "A spouse's hidden income",
    situation:
      "An attorney suspects that a business owner's reported income in a divorce is far below what the business earns.",
    work: "We rebuild the business's revenue from bank deposits and sales records, trace personal expenses paid by the company and test the stated valuation.",
    receive:
      "An expert report on income and value, and testimony in deposition or at trial if the matter does not settle.",
  },
  {
    title: "A wire sent after a convincing call",
    situation:
      "A finance team sends a large wire after a call that sounded exactly like the chief executive. The real executive made no such call.",
    work: "We preserve the call recording and phone records, examine the audio for signs of voice cloning, trace the wire through the receiving banks and map the accounts involved.",
    receive:
      "A timeline, a media examination finding with stated confidence and a records package for the bank, insurer and law enforcement referral.",
  },
];

const TERMS = [
  {
    term: "Chain of custody",
    def: "A log showing who held a piece of evidence and when, so no one can say it was changed.",
  },
  {
    term: "Forensic image",
    def: "An exact copy of a device or drive, made so the original stays untouched.",
  },
  {
    term: "Beneficial owner",
    def: "The person who ultimately owns or controls a company, even if their name is not on its paperwork.",
  },
  {
    term: "Shell company",
    def: "A company with little or no real business, often used to pass money through or hide who is behind it.",
  },
  {
    term: "Loss quantification",
    def: "Calculating how much money was lost, and showing the method so another expert could check it.",
  },
  {
    term: "Expert report",
    def: "A written opinion, with its basis and method, prepared for use in a court or similar proceeding.",
  },
];

const JUMPS = ["Warning signs", "The first 48 hours", "Illustrative cases", "Glossary"];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        exhibit={<ResourcesExhibit />}
        eyebrow="Resources"
        title="What to look for, and what to do first."
        lede="A practical guide for organizations, attorneys and families who suspect that money is not where it should be."
      >
        <nav className={kit.jump} aria-label="On this page">
          {JUMPS.map((label, i) => (
            <a key={label} href={`#r${i + 1}`}>
              <span>{i + 1}</span>
              {label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* Warning signs */}
      <Section theme="light" id="r1" className={styles.anchor}>
        <Head
          eyebrow="Warning signs"
          title="Patterns that come up again and again."
          lede="None of these proves wrongdoing. Each one is a reason to ask a question while the records still exist."
        />
        <div className={styles.groups}>
          {SIGN_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 120} className={styles.group}>
              <span className={styles.groupNum}>{i + 1}</span>
              <h3 className={styles.groupTitle}>{g.title}</h3>
              <Bullets items={g.items} className={styles.groupList} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* The first 48 hours */}
      <Section theme="dark" id="r2" className={styles.anchor}>
        <div className={kit.split}>
          <div className={kit.sticky}>
            <Head
              stack
              eyebrow="If you suspect fraud"
              title={
                <>
                  The first <Marked>48 hours.</Marked>
                </>
              }
              lede="Six steps that protect the evidence. What you do early often decides what can be proved later. This is general guidance, not legal advice."
            />
          </div>
          <ol className={styles.checklist}>
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} className={styles.check}>
                <span className={styles.box} aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <path d="M5 17 C 9 20, 11 24, 13 26 C 17 17, 22 10, 29 4" pathLength={1} />
                  </svg>
                </span>
                <div>
                  <span className={styles.stepNum}>Step {i + 1}</span>
                  <h3 className={styles.checkTitle}>{step.title}</h3>
                  <p className={styles.checkBody}>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Illustrative engagements */}
      <Section theme="light" id="r3" className={styles.anchor}>
        <Head
          eyebrow="Illustrative engagements"
          title="What the work looks like in practice."
          lede="These scenarios are built from common fact patterns. They are not descriptions of past clients."
        />
        <ol className={styles.cases}>
          {CASES.map((c, i) => (
            <Reveal as="li" key={c.title} className={styles.case}>
              <div className={styles.caseHead}>
                <span className={styles.groupNum}>{i + 1}</span>
                <h3 className={styles.caseTitle}>{c.title}</h3>
                <span className={styles.stamp}>Illustrative</span>
              </div>
              <dl className={styles.caseBody}>
                <div>
                  <dt className={kit.label}>Situation</dt>
                  <dd>{c.situation}</dd>
                </div>
                <div>
                  <dt className={kit.label}>Our work</dt>
                  <dd>{c.work}</dd>
                </div>
                <div>
                  <dt className={kit.label}>You receive</dt>
                  <dd>{c.receive}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Glossary */}
      <Section theme="dark" id="r4" className={styles.anchor}>
        <Head eyebrow="Terms you will hear" title="A short glossary." />
        <dl className={styles.terms}>
          {TERMS.map((t, i) => (
            <Reveal
              key={t.term}
              delay={(i % 2) * 100}
              className={styles.term}
            >
              <dt style={{ "--n": `"${i + 1}"` } as CSSProperties}>{t.term}</dt>
              <dd>{t.def}</dd>
            </Reveal>
          ))}
        </dl>
        <p className={styles.note}>The guidance on this page is general information, not legal advice.</p>
      </Section>

      <Brief
        title={
          <>
            Seeing one of
            <br />
            these signs<b>?</b>
          </>
        }
        placeholder="Describe what you found…"
      />
    </>
  );
}
