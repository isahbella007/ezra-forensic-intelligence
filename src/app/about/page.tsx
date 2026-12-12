import type { Metadata } from "next";
import Brief from "@/components/Brief";
import { Bullets, Head, Rows, Section, kit } from "@/components/kit";
import Marked from "@/components/Marked";
import { AboutExhibit } from "@/components/Exhibits";
import PageHero from "@/components/PageHero";
import Redacted from "@/components/Redacted";
import Reveal from "@/components/Reveal";
import { PENDING } from "@/lib/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "EZRA Forensic Intelligence is led by Didier Ngay, MS Forensic Accounting, CFE, CDFM, PMP, with fifteen years in forensic accounting and federal financial management.",
};

const FACTS = [
  { value: "15", label: "years in forensic accounting & federal finance" },
  { value: "31", label: "accountants led at USAID, Accra" },
  { value: "6", label: "countries in his regional portfolio" },
  { value: "EN/FR", label: "works in English and French" },
];

const CREDENTIALS = [
  "Master of Science, Forensic Accounting",
  "Certified Fraud Examiner (CFE)",
  "Certified Defense Financial Manager (CDFM)",
  "Project Management Professional (PMP)",
];

const COMMITMENTS = [
  {
    title: "Independence",
    body: "We report what the records show, including findings a client would rather not read.",
  },
  {
    title: "Confidentiality",
    body: "Client material is shared only with the people the client names, and stored in systems agreed in advance.",
  },
  {
    title: "Documented method",
    body: "Each step is recorded, so another examiner could repeat it and reach the same result.",
  },
  {
    title: "People over models",
    body: "AI finds leads. A trained examiner decides what they mean and signs the report.",
  },
];

const EXPECT = [
  {
    title: "A reply within one business day",
    body: "Every inquiry is read by the principal, who proposes a time for your free 25-minute call.",
  },
  {
    title: "A written scope before any work",
    body: "You see what we will do, what it should cost and what could change either.",
  },
  {
    title: "Reports a non-accountant can follow",
    body: "Findings are explained in plain language, with the supporting records attached for those who want to check.",
  },
  {
    title: "Honest limits",
    body: "If the records cannot answer the question, we say so, and we do not stretch a finding to fit a hoped-for outcome.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        exhibit={<AboutExhibit />}
        eyebrow="About EZRA"
        title="An investigation firm run by an auditor."
        lede="EZRA was founded to bring the discipline of federal financial management and forensic accounting to private investigations, and to apply modern AI tools without giving up human judgment."
      />

      {/* The principal */}
      <Section theme="light">
        <div className={styles.profile}>
          <div className={kit.sticky}>
            <Reveal>
              <div className={styles.photo}>
                <span>Portrait of Didier Ngay</span>
                <span className={styles.photoNote}>photo to come</span>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className={kit.eyebrow}>The principal</p>
              <h2 className={styles.name}>Didier Ngay</h2>
              <p className={styles.role}>Founder & Principal · MS · CFE · CDFM · PMP</p>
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

            <Reveal className={styles.bio}>
              <p className={kit.big}>
                Didier Ngay has spent fifteen years in forensic accounting and federal financial
                management, reviewing how organizations account for public and private money and
                where those controls fail.
              </p>
              <p>
                He served as Regional Deputy Controller at the U.S. Agency for International
                Development mission in Accra, Ghana, where he supervised a team of 31 accountants
                and managed financial operations across a six-country portfolio. He assessed the
                financial systems and internal controls of implementing partners before federal
                funds were released.
              </p>
              <p>
                His earlier work includes financial management audit-readiness support for the
                Department of Defense, project management in finance at Amazon, and service as an
                officer in the U.S. Army Reserve. At Amazon he built two internal tools that use
                large language models to trace accounting entries and support month-end close.
              </p>
              <p>
                He provides expert witness testimony in forensic accounting matters and works in
                English and French.
              </p>
            </Reveal>

            <Reveal className={styles.creds}>
              <h3 className={kit.label}>Credentials</h3>
              <Bullets items={CREDENTIALS} className={styles.credList} />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section theme="dark">
        <Head eyebrow="How we work" title="Four commitments that apply to every matter." />
        <Rows items={COMMITMENTS.map((c) => ({ key: c.title, title: c.title, body: c.body }))} />
      </Section>

      <Section theme="light">
        <div className={kit.split}>
          <div className={kit.sticky}>
            <Head
              stack
              eyebrow="What clients can expect"
              title={
                <>
                  Plain answers and <Marked>no surprises.</Marked>
                </>
              }
            />
          </div>
          <Rows items={EXPECT.map((e) => ({ key: e.title, title: e.title, body: e.body }))} />
        </div>
      </Section>

      <Section theme="dark" tight>
        <div className={kit.split}>
          <Head
            stack
            eyebrow="Licensing and staff"
            title="Licensed to investigate in the District of Columbia."
          />
          <Reveal className={styles.license}>
            <p>
              EZRA Forensic Intelligence, LLC is a licensed private detective business in the
              District of Columbia. License no. <span className="placeholder">{PENDING.license}</span>
            </p>
            <p>
              <span className="placeholder">[QUALIFIED REPRESENTATIVE: name and license number]</span>
            </p>
            <p>
              <span className="placeholder">[ADVISORS AND PARTNER FIRMS: names, credentials, roles]</span>
            </p>
          </Reveal>
        </div>
      </Section>

      <Brief
        title={
          <>
            Start with a
            <br />
            confidential call<b>.</b>
          </>
        }
      />
    </>
  );
}
