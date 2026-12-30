import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Brief from "@/components/Brief";
import Folds from "@/components/Folds";
import PageHero from "@/components/PageHero";
import { Added, showCopy, type Copy } from "@/components/ui";
import { NUMERALS, PageLists, Spread, Spreads } from "@/components/Spread";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every engagement starts with a clear question, a written scope and a fixed way of recording what we find. Six practice areas cover most of what clients bring to us.",
};

/*
 * Wording on this page comes from the content PDF. Do not reword it. The exceptions came
 * from client feedback: `line` (the hero's one-line summaries) and anything marked `added`.
 */

type Service = {
  slug: string;
  title: Copy;
  line: string;
  for: Copy;
  columns: { label: Copy; items: Copy[] }[];
};

const SERVICES: Service[] = [
  {
    slug: "forensic-accounting",
    title: "Forensic accounting investigations",
    line: "Trace missing or misused funds",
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
    title: "AI-assisted evidence analysis",
    line: "Search large records with AI",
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
          { added: "Client records are never entered into public AI tools" },
        ],
      },
    ],
  },
  {
    slug: "deepfake-verification",
    title: "Deepfake and digital media verification",
    line: "Detect deepfakes and forgeries",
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
    title: "Due diligence and open-source intelligence",
    line: "Vet people and companies",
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
    title: "Expert witness testimony",
    line: "Explain the evidence in court",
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
  {
    slug: "business-valuation",
    title: { added: "Business valuation" },
    line: "Establish what a business is worth",
    for: { added: "For decisions and disputes that depend on what a business is worth." },
    columns: [
      {
        label: { added: "When it is needed" },
        items: [
          { added: "Sale, purchase or buyout of a business" },
          { added: "Divorce and estate matters" },
          { added: "Disputes between owners" },
          { added: "Testing a value that someone else has stated" },
        ],
      },
      {
        label: { added: "What you receive" },
        items: [
          { added: "A written valuation report" },
          { added: "The records and assumptions behind the figure" },
          { added: "The method, explained in plain language" },
          { added: "A clear statement of limits" },
        ],
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        tone="green"
        label="Services"
        title="Investigations that begin with the money."
        lede={
          <>
            Every engagement starts with a clear question, a written scope and a fixed way of recording what we
            find. <Added>Six</Added> practice areas cover most of what clients bring to us.
          </>
        }
        aside={<Contents />}
      />

      {/* Each practice area as an open book: a green left page, a paper right page */}
      <Spreads>
        {SERVICES.map((s, i) => (
          <Spread
            key={s.slug}
            id={s.slug}
            numeral={NUMERALS[i]}
            title={showCopy(s.title)}
            foot={showCopy(s.for)}
            page={<PageLists columns={s.columns} />}
            phone={<Folds items={s.columns.map((c) => ({ title: c.label, list: c.items }))} />}
          />
        ))}
      </Spreads>

      <Brief
        title="Not sure which service fits?"
        body="Describe the situation in a few sentences. We will tell you where we would start and what it is likely to involve."
      />
    </>
  );
}

/** The hero's contents page: one-line summary, dotted leader, chapter numeral. Each line jumps to its chapter. */
function Contents() {
  return (
    <Box component="nav" aria-label="Practice areas" sx={{ borderTop: "1px solid rgba(245, 241, 232, 0.4)" }}>
      <Box component="ol">
        {SERVICES.map((s, i) => (
          <Box component="li" key={s.slug} sx={{ borderBottom: "1px solid rgba(245, 241, 232, 0.16)" }}>
            <Link
              href={`#${s.slug}`}
              sx={{
                display: "flex",
                alignItems: "baseline",
                gap: { xs: 1, sm: 1.5 },
                py: "16px",
                fontFamily: "var(--font-serif), Georgia, serif",
                // Small enough on phones for every line to stay on one row
                fontSize: { xs: "clamp(15px, 4.6vw, 18px)", md: "clamp(18px, 1.5vw, 21px)" },
                lineHeight: 1.3,
                color: "ezra.ivory",
                "& .leader": { transition: "opacity 250ms" },
                "&:hover .leader": { opacity: 1 },
              }}
            >
              <span>
                <Added>{s.line}</Added>
              </span>
              <Box
                className="leader"
                aria-hidden="true"
                sx={{
                  flex: 1,
                  minWidth: { xs: 0, sm: 24 },
                  borderBottom: "1px dotted rgba(245, 241, 232, 0.5)",
                  opacity: 0.6,
                  transform: "translateY(-5px)",
                }}
              />
              <Box component="span" sx={{ flex: "none", minWidth: 28, textAlign: "right", color: "rgba(245, 241, 232, 0.9)" }}>
                {NUMERALS[i]}
              </Box>
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
