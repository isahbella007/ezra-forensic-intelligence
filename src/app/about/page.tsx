import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Brief from "@/components/Brief";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Band, Big, Head, Kicker, MarkedList, Placeholder, RuleGrid, RuleItem, Section, Split, Sticky, Title } from "@/components/ui";
import { PENDING } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "EZRA was founded to bring the discipline of federal financial management and forensic accounting to private investigations, and to apply modern AI tools without giving up human judgment.",
};

/* All wording on this page comes from the content PDF. Do not add to it. */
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
    body: "Every inquiry is read by the principal, who proposes a time to talk.",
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

const serif = "var(--font-serif), Georgia, serif";

export default function AboutPage() {
  return (
    <>
      <PageHero
        tone="green"
        label="About EZRA"
        title="An investigation firm run by an auditor."
        lede="EZRA was founded to bring the discipline of federal financial management and forensic accounting to private investigations, and to apply modern AI tools without giving up human judgment."
        ledeBeside
      />

      {/* The principal: portrait and name plate held on the left, the biography on the right */}
      <Section>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.8fr) minmax(0, 1.6fr)" },
            gap: "48px clamp(40px, 6vw, 96px)",
            alignItems: "start",
          }}
        >
          <Sticky>
            <Portrait />
          </Sticky>
          <div>
            <Reveal>
              <Typography sx={{ fontFamily: serif, fontSize: "clamp(26px, 2.6vw, 38px)", lineHeight: 1.25, maxWidth: "20em" }}>
                Didier Ngay has spent fifteen years in forensic accounting and federal financial
                management, reviewing how organizations account for public and private money and
                where those controls fail.
              </Typography>
            </Reveal>
            <Reveal
              delay={0.1}
              sx={{
                display: "grid",
                gap: "20px",
                maxWidth: "38em",
                mt: 5,
                pt: 4,
                borderTop: 1,
                borderColor: "text.primary",
                color: "text.secondary",
              }}
            >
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
                Didier holds a Master of Science in Forensic Accounting, and the Certified Fraud
                Examiner, Certified Defense Financial Manager and Project Management Professional
                credentials. He provides expert witness testimony in forensic accounting matters
                and works in English and French.
              </p>
            </Reveal>
          </div>
        </Box>
      </Section>

      {/* How we work: the green band, four commitments in aligned columns */}
      <Band>
        <Head label="How we work" title="Four commitments that apply to every matter." />
        <RuleGrid columns={{ xs: 1, sm: 2, md: 4 }}>
          {COMMITMENTS.map((c) => (
            <RuleItem key={c.title} rows={2} sx={{ borderColor: "rgba(245, 241, 232, 0.4)" }}>
              <Typography variant="h4">{c.title}</Typography>
              <Typography variant="body2" sx={{ mt: "14px", color: "text.secondary" }}>
                {c.body}
              </Typography>
            </RuleItem>
          ))}
        </RuleGrid>
      </Band>

      {/* What clients can expect: heading held while the four points pass */}
      <Section>
        <Split>
          <Sticky>
            <Head stack label="What clients can expect" title="Plain answers and no surprises." />
          </Sticky>
          <MarkedList marks={EXPECT.map((_, i) => String(i + 1))} items={EXPECT} />
        </Split>
      </Section>

      {/* Licensing and staff: the statement's first line sits level with the heading's */}
      <Section alt>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.9fr) minmax(0, 1.3fr)" },
            columnGap: "clamp(40px, 6vw, 112px)",
            alignItems: "baseline",
          }}
        >
          <Kicker sx={{ gridColumn: { md: "1 / -1" } }}>Licensing and staff</Kicker>
          <Title>Licensed to investigate in the District of Columbia.</Title>
          <Reveal sx={{ display: "grid", gap: "20px", mt: { xs: 4, md: "18px" } }}>
            <Big>
              EZRA Forensic Intelligence, LLC is a licensed private detective business in the
              District of Columbia. License no. <Placeholder>{PENDING.license}</Placeholder>
            </Big>
            <p>
              <Placeholder block>
                [QUALIFIED REPRESENTATIVE: name and license number of the licensed private
                detective who manages field operations]
              </Placeholder>
            </p>
            <p>
              <Placeholder block>
                [ADVISORS AND PARTNER FIRMS: add names, credentials and roles once confirmed]
              </Placeholder>
            </p>
          </Reveal>
        </Box>
      </Section>

      <Brief
        title="Start with a confidential conversation."
        body="Tell us what you are dealing with. We will say whether we can help and how we would begin."
      />
    </>
  );
}

/** The principal's portrait, with his name and role beneath it like a plate. */
function Portrait() {
  return (
    <Reveal as="figure" sx={{ maxWidth: { xs: 340, md: "none" } }}>
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          aspectRatio: "4 / 5",
          p: 3,
          textAlign: "center",
          background: "linear-gradient(160deg, #ddd5c6, #c9c0ae)",
        }}
      >
        <Placeholder block>[PORTRAIT OF DIDIER NGAY: ADD PHOTO]</Placeholder>
      </Box>
      <Box component="figcaption" sx={{ mt: "20px", pt: "16px", borderTop: 1, borderColor: "text.primary" }}>
        <Typography sx={{ fontFamily: serif, fontSize: { xs: 24, md: 28 }, lineHeight: 1.15 }}>Didier Ngay</Typography>
        <Typography variant="overline" component="p" sx={{ mt: "8px", color: "text.secondary" }}>
          Founder and Principal
        </Typography>
      </Box>
    </Reveal>
  );
}
