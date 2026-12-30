import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Brief from "@/components/Brief";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Bullets, Head, RuleGrid, RuleItem, Section, Split, Sticky } from "@/components/ui";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "A practical guide for organizations, attorneys and families who suspect that money is not where it should be.",
};

/* All wording on this page comes from the content PDF. Do not add to it. */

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
    body: "We will tell you what to preserve, what to collect and whether a deeper investigation makes sense.",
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

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        label="Resources"
        title="What to look for, and what to do first."
        lede="A practical guide for organizations, attorneys and families who suspect that money is not where it should be."
      />

      {/* Warning signs */}
      <Section>
        <Head
          label="Warning signs"
          title="Patterns that come up again and again."
          lede="None of these proves wrongdoing. Each one is a reason to ask a question while the records still exist."
        />
        <RuleGrid columns={{ xs: 1, md: 3 }} sx={{ gap: "48px clamp(32px, 4vw, 56px)" }}>
          {SIGN_GROUPS.map((g) => (
            <RuleItem key={g.title} rows={2}>
              <Typography variant="h3" sx={{ mb: "20px" }}>
                {g.title}
              </Typography>
              <Bullets items={g.items} />
            </RuleItem>
          ))}
        </RuleGrid>
      </Section>

      {/* The first 48 hours */}
      <Section alt>
        <Split>
          <Sticky>
            <Head
              stack
              label="If you suspect fraud"
              title="The first 48 hours: six steps that protect the evidence."
              lede="What you do early often decides what can be proved later. This is general guidance, not legal advice."
            />
          </Sticky>
          <Box component="ol" sx={{ borderTop: 1, borderColor: "text.primary" }}>
            {STEPS.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "88px minmax(0, 1fr)" },
                  gap: "6px 32px",
                  py: "28px",
                  borderBottom: 1,
                  borderColor: "ezra.rule",
                }}
              >
                <Typography
                  variant="overline"
                  component="span"
                  sx={{ gridRow: { sm: "span 2" }, pt: { sm: "4px" }, color: "ezra.muted", letterSpacing: "0.14em" }}
                >
                  Step {i + 1}
                </Typography>
                <Typography variant="h3">{step.title}</Typography>
                <Typography sx={{ color: "text.secondary" }}>{step.body}</Typography>
              </Reveal>
            ))}
          </Box>
        </Split>
      </Section>

      {/* Illustrative engagements */}
      <Section>
        <Head
          label="Illustrative engagements"
          title="What the work looks like in practice."
          lede="These scenarios are built from common fact patterns. They are not descriptions of past clients."
        />
        <RuleGrid component="ol" columns={{ xs: 1, md: 3 }} sx={{ gap: "48px clamp(32px, 4vw, 56px)" }}>
          {CASES.map((c) => (
            <RuleItem key={c.title} rows={4}>
              <Typography variant="h4">{c.title}</Typography>
              <Typography variant="body2" sx={{ mt: "18px", color: "text.secondary" }}>
                <Box component="strong" sx={{ fontWeight: 600, color: "text.primary" }}>
                  Situation.
                </Box>{" "}
                {c.situation}
              </Typography>
              {[
                ["Our work", c.work],
                ["You receive", c.receive],
              ].map(([label, text]) => (
                <Box key={label} sx={{ mt: "20px", pt: 2, borderTop: 1, borderColor: "ezra.rule" }}>
                  <Typography variant="overline" component="p" sx={{ color: "text.secondary", letterSpacing: "0.14em" }}>
                    {label}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                    {text}
                  </Typography>
                </Box>
              ))}
            </RuleItem>
          ))}
        </RuleGrid>
      </Section>

      {/* Glossary */}
      <Section alt>
        <Head label="Terms you will hear" title="A short glossary." />
        <Box
          component="dl"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            columnGap: "clamp(40px, 6vw, 96px)",
            borderTop: 1,
            borderColor: "text.primary",
          }}
        >
          {TERMS.map((t) => (
            <Reveal key={t.term} sx={{ py: 3, borderBottom: 1, borderColor: "ezra.rule" }}>
              <Typography variant="h3" component="dt">
                {t.term}
              </Typography>
              <Typography variant="body2" component="dd" sx={{ mt: 1, color: "text.secondary" }}>
                {t.def}
              </Typography>
            </Reveal>
          ))}
        </Box>
      </Section>

      <Brief
        title="Seeing one of these signs?"
        body="Describe what you found. We will tell you what to preserve and whether an investigation is worth the cost."
      />
    </>
  );
}
