import type { Metadata } from "next";
import Brief from "@/components/Brief";
import { Bullets, kit } from "@/components/kit";
import { ServicesExhibit } from "@/components/Exhibits";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { pad } from "@/lib/site";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Forensic accounting investigations, AI-assisted evidence analysis, deepfake verification, due diligence and expert witness testimony.",
};

const SERVICES = [
  {
    slug: "forensic-accounting",
    short: "Forensic accounting",
    title: "Forensic accounting investigations",
    quote: "Invoices from one vendor keep landing just under the approval limit.",
    for: "For suspected fraud, misappropriation and financial misconduct.",
    columns: [
      {
        label: "What we investigate",
        items: [
          "Embezzlement and payroll fraud",
          "Vendor schemes, shell companies and kickbacks",
          "False billing and cost mischarging",
          "Misuse of grant and donor funds",
          "Hidden assets in divorce and estate disputes",
        ],
      },
      {
        label: "What you receive",
        items: [
          "A reconstruction of the transactions, with source records",
          "A loss estimate and how it was calculated",
          "Exhibits organized for counsel",
          "A written statement of methods and limits",
        ],
      },
    ],
  },
  {
    slug: "ai-analysis",
    short: "AI-assisted analysis",
    title: "AI-assisted evidence analysis",
    quote: "We have years of ledgers and emails. Nobody can read them all.",
    for: "For large record sets that are too big to read line by line.",
    columns: [
      {
        label: "What we do",
        items: [
          "Anomaly detection across general ledgers and payment files",
          "Language analysis of emails, chats and contracts",
          "Entity matching across vendors, employees and addresses",
          "Timeline building from mixed sources",
        ],
      },
      {
        label: "How we keep it reliable",
        items: [
          "An analyst reviews every flag before it is reported",
          "The method and settings are written down",
          "Results are tested against records we can verify",
          "Client data stays inside agreed systems",
        ],
      },
    ],
  },
  {
    slug: "deepfake-verification",
    short: "Deepfake verification",
    title: "Deepfake and digital media verification",
    quote: "Finance wired funds after a call that sounded exactly like our CEO.",
    for: "For audio, video, images and documents whose authenticity is in doubt.",
    columns: [
      {
        label: "Where it comes up",
        items: [
          "Cloned voices used to authorize wire transfers",
          "Edited recordings offered as evidence",
          "Altered invoices, contracts and identity documents",
          "Impersonation of executives on video calls",
        ],
      },
      {
        label: "What you receive",
        items: [
          "A finding on whether the material shows signs of manipulation",
          "A plain statement of confidence and its limits",
          "Guidance on preserving the original files",
        ],
      },
    ],
  },
  {
    slug: "due-diligence",
    short: "Due diligence",
    title: "Due diligence and open-source intelligence",
    quote: "Who really owns the company we are about to sign with?",
    for: "For decisions about people and companies you do not yet know well.",
    columns: [
      {
        label: "What we research",
        items: [
          "Counterparties, vendors and joint-venture partners",
          "Executives, directors and key hires",
          "Beneficial ownership and related entities",
          "Litigation, sanctions and adverse media",
        ],
      },
      {
        label: "How we work",
        items: [
          "Public records and open sources only",
          "Every source cited and dated",
          "Gaps in the record reported as gaps",
        ],
      },
    ],
  },
  {
    slug: "expert-witness",
    short: "Expert witness",
    title: "Expert witness testimony",
    quote: "Our case turns on the financial evidence. We need an expert.",
    for: "For disputes that turn on financial evidence and need a qualified, independent voice.",
    columns: [
      {
        label: "Where we testify",
        items: [
          "Depositions and trial",
          "Administrative hearings",
          "Arbitration and mediation",
          "Fraud, damages and tracing disputes",
        ],
      },
      {
        label: "How we prepare",
        items: [
          "A written report that states the method and its limits",
          "Exhibits that a jury or judge can follow",
          "Preparation with counsel before testimony",
          "An opinion that is ours, whoever retains us",
        ],
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        exhibit={<ServicesExhibit />}
        eyebrow="Services"
        title="Investigations that begin with the money."
        lede="Every engagement starts with a clear question, a written scope and a fixed way of recording what we find. Five practice areas cover most of what clients bring to us."
      >
        <nav className={kit.jump} aria-label="Services on this page">
          {SERVICES.map((s, i) => (
            <a key={s.slug} href={`#${s.slug}`}>
              <span>{pad(i + 1)}</span>
              {s.short}
            </a>
          ))}
        </nav>
      </PageHero>

      {SERVICES.map((s, i) => {
        const theme = i % 2 === 0 ? "light" : "dark";
        return (
          <section
            key={s.slug}
            id={s.slug}
            data-theme={theme}
            className={`${kit.section} ${kit[theme]} ${styles.service}`}
          >
            <div className={styles.side}>
              <div className={kit.sticky}>
                <span className={styles.num} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <p className={styles.quote}>“{s.quote}”</p>
              </div>
            </div>

            <div>
              <Reveal>
                <p className={kit.eyebrow}>
                  Practice area {pad(i + 1)} of {pad(SERVICES.length)}
                </p>
                <h2 className={styles.title}>{s.title}</h2>
                <p className={styles.for}>{s.for}</p>
              </Reveal>
              <div className={styles.columns}>
                {s.columns.map((col, c) => (
                  <Reveal key={col.label} delay={120 + c * 120}>
                    <h3 className={kit.label}>{col.label}</h3>
                    <Bullets items={col.items} className={styles.list} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <Brief
        title={
          <>
            Not sure which
            <br />
            service fits<b>?</b>
          </>
        }
        placeholder="Describe the situation in a few sentences…"
      />
    </>
  );
}
