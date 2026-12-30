import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Brief from "@/components/Brief";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceIndex from "@/components/ServiceIndex";
import { Big, Kicker, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Every engagement starts with a clear question, a written scope and a fixed way of recording what we find. Five practice areas cover most of what clients bring to us.",
};

/* All wording on this page comes from the content PDF. Do not add to it. */
const NUMERALS = ["I", "II", "III", "IV", "V"];

const SERVICES = [
  {
    slug: "forensic-accounting",
    title: "Forensic accounting investigations",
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
    title: "Deepfake and digital media verification",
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
        label="Services"
        title="Investigations that begin with the money."
        lede="Every engagement starts with a clear question, a written scope and a fixed way of recording what we find. Five practice areas cover most of what clients bring to us."
      />

      {/* Five chapters with a sticky index beside them */}
      <Section sx={{ pt: "clamp(64px, 8vw, 104px)" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "260px minmax(0, 1fr)" },
            gap: "48px clamp(48px, 7vw, 120px)",
            alignItems: "start",
          }}
        >
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              position: "sticky",
              top: "calc(var(--header) + 40px)",
            }}
          >
            <ServiceIndex items={SERVICES.map((s, i) => ({ slug: s.slug, title: s.title, numeral: NUMERALS[i] }))} />
          </Box>

          <div>
            {SERVICES.map((s, i) => (
              <Box
                component="article"
                key={s.slug}
                id={s.slug}
                sx={{
                  scrollMarginTop: "calc(var(--header) + 40px)",
                  pt: i ? "clamp(72px, 9vw, 120px)" : 0,
                  pb: "clamp(72px, 9vw, 120px)",
                  borderBottom: i < SERVICES.length - 1 ? 1 : 0,
                  borderColor: "ezra.rule",
                }}
              >
                <Reveal sx={{ display: "flex", alignItems: "baseline", gap: { xs: 2, sm: 3 } }}>
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      flex: "none",
                      minWidth: { xs: 44, sm: 72 },
                      fontFamily: "var(--font-serif), Georgia, serif",
                      fontSize: { xs: 36, sm: 56 },
                      lineHeight: 1,
                      color: "ezra.rule",
                    }}
                  >
                    {NUMERALS[i]}
                  </Box>
                  <Typography variant="h2" sx={{ maxWidth: "14em" }}>
                    {s.title}
                  </Typography>
                </Reveal>

                <Reveal sx={{ pl: { sm: "96px" } }}>
                  <Big sx={{ mt: "28px", maxWidth: "26em", color: "text.secondary" }}>{s.for}</Big>

                  {/* Two ruled lists side by side, read like a schedule */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: "40px clamp(32px, 4vw, 56px)",
                      mt: "clamp(40px, 5vw, 56px)",
                    }}
                  >
                    {s.columns.map((col) => (
                      <div key={col.label}>
                        <Kicker sx={{ pb: "12px", borderBottom: 1, borderColor: "text.primary" }}>{col.label}</Kicker>
                        <Box component="ul">
                          {col.items.map((item) => (
                            <Typography
                              component="li"
                              key={item}
                              sx={{ py: "14px", borderBottom: 1, borderColor: "ezra.rule", lineHeight: 1.5 }}
                            >
                              {item}
                            </Typography>
                          ))}
                        </Box>
                      </div>
                    ))}
                  </Box>
                </Reveal>
              </Box>
            ))}
          </div>
        </Box>
      </Section>

      <Brief
        title="Not sure which service fits?"
        body="Describe the situation in a few sentences. We will tell you where we would start and what it is likely to involve."
      />
    </>
  );
}
