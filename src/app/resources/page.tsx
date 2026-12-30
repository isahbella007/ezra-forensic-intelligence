import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Brief from "@/components/Brief";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Folds from "@/components/Folds";
import GlossaryCards from "@/components/GlossaryCards";
import { Added, Band, Head, HeroIndex, MarkedList, Section, Split, Sticky } from "@/components/ui";

export const metadata: Metadata = {
  title: "Client Guide",
  description:
    "A practical guide for organizations, attorneys and families who suspect that money is not where it should be.",
};

/* All wording on this page comes from the content PDF, except its name: "Resources" became
   "Client Guide" after client feedback. The address is still /resources. */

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

const NUMERALS = ["I", "II", "III", "IV"];
const SECTIONS = [
  { id: "warning-signs", name: "Warning signs" },
  { id: "first-48-hours", name: "If you suspect fraud" },
  { id: "engagements", name: "Illustrative engagements" },
  { id: "glossary", name: "Terms you will hear" },
];
const anchor = { scrollMarginTop: "var(--header)" };

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        tone="green"
        label="Client Guide"
        title="What to look for, and what to do first."
        lede="A practical guide for organizations, attorneys and families who suspect that money is not where it should be."
        aside={
          <HeroIndex
            numerals
            label="On this page"
            items={SECTIONS.map((x, i) => ({ name: x.name, note: NUMERALS[i], href: `#${x.id}` }))}
          />
        }
      />

      {/* I. Warning signs: three settings, each a ruled list. Phones: rows that open on tap. */}
      <Section id="warning-signs" sx={anchor}>
        <Head
          label="Warning signs"
          title="Patterns that come up again and again."
          lede="None of these proves wrongdoing. Each one is a reason to ask a question while the records still exist."
        />
        <Box
          sx={{
            display: { xs: "none", md: "grid" },
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gridTemplateRows: "auto auto",
            columnGap: "clamp(32px, 4vw, 56px)",
          }}
        >
          {SIGN_GROUPS.map((g) => (
            <Reveal key={g.title} sx={{ gridRow: "span 2", display: "grid", gridTemplateRows: "subgrid" }}>
              <Typography
                variant="h3"
                sx={{ pb: "16px", borderBottom: "2px solid", borderColor: "primary.main", alignSelf: "end" }}
              >
                {g.title}
              </Typography>
              <Box component="ul">
                {g.items.map((item) => (
                  <Typography
                    component="li"
                    key={item}
                    sx={{ py: "14px", borderBottom: 1, borderColor: "divider", lineHeight: 1.5 }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            </Reveal>
          ))}
        </Box>
        <Box sx={{ display: { md: "none" }, mx: "calc(-1 * var(--gutter))", borderTop: 1, borderColor: "text.primary" }}>
          <Folds titles="serif" items={SIGN_GROUPS.map((g) => ({ title: g.title, list: g.items }))} />
        </Box>
      </Section>

      {/* II. The first 48 hours: the green band, heading held while the steps pass */}
      <Band id="first-48-hours" sx={anchor}>
        <Split>
          <Sticky>
            <Head
              stack
              label="If you suspect fraud"
              title="The first 48 hours: six steps that protect the evidence."
              lede="What you do early often decides what can be proved later. This is general guidance, not legal advice."
            />
            {/* The same six steps on one page. Its source is print/first-48-hours.html. */}
            <Link
              component="a"
              href="/ezra-first-48-hours.pdf"
              download
              sx={{
                display: "inline-block",
                mb: { xs: 5, md: 0 },
                pb: "3px",
                fontSize: 15,
                fontWeight: 500,
                borderBottom: 1,
                borderColor: "currentColor",
              }}
            >
              <Added>Download the six steps (PDF) ↓</Added>
            </Link>
          </Sticky>
          <MarkedList marks={STEPS.map((_, i) => String(i + 1))} items={STEPS} />
        </Split>
      </Band>

      {/* III. Illustrative engagements: a case register, one row per case, columns aligned */}
      <Section alt id="engagements" sx={anchor}>
        <Head
          label="Illustrative engagements"
          title="What the work looks like in practice."
          lede="These scenarios are built from common fact patterns. They are not descriptions of past clients."
        />
        <Box
          component="ol"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.8fr) repeat(3, minmax(0, 1fr))" },
            columnGap: "clamp(28px, 3vw, 44px)",
            borderTop: 1,
            borderColor: "text.primary",
          }}
        >
          {CASES.map((c, i) => (
            <Reveal
              as="li"
              key={c.title}
              sx={{
                gridColumn: { md: "1 / -1" },
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "subgrid" },
                py: { xs: "32px", md: "44px" },
                borderBottom: 1,
                borderColor: "ezra.rule",
              }}
            >
              <div>
                <Typography variant="overline" component="p" sx={{ color: "primary.main", lineHeight: 1.6 }}>
                  {String(i + 1).padStart(2, "0")}
                </Typography>
                <Typography variant="h4" component="h3" sx={{ mt: "14px", maxWidth: "10em" }}>
                  {c.title}
                </Typography>
              </div>
              {/* Wide screens: three aligned columns, each under a green label */}
              {[
                ["Situation", c.situation],
                ["Our work", c.work],
                ["You receive", c.receive],
              ].map(([label, text]) => (
                <Box key={label} sx={{ display: { xs: "none", md: "block" } }}>
                  <Typography
                    variant="overline"
                    component="p"
                    sx={{ pb: "10px", borderBottom: 1, borderColor: "primary.main", color: "primary.main", lineHeight: 1.6 }}
                  >
                    {label}
                  </Typography>
                  <Typography sx={{ mt: "12px", color: "text.secondary", fontSize: 15, lineHeight: 1.6 }}>{text}</Typography>
                </Box>
              ))}
              {/* Phones: the situation in full, then the two answers open on tap */}
              <Box sx={{ display: { md: "none" } }}>
                <Typography sx={{ mt: "18px", color: "text.secondary", fontSize: 15, lineHeight: 1.6 }}>
                  <Box component="strong" sx={{ fontWeight: 600, color: "text.primary" }}>
                    Situation.
                  </Box>{" "}
                  {c.situation}
                </Typography>
                <Box sx={{ mt: 2, mx: "calc(-1 * var(--gutter))", borderTop: 1, borderColor: "ezra.rule" }}>
                  <Folds
                    items={[
                      { title: "Our work", body: c.work },
                      { title: "You receive", body: c.receive },
                    ]}
                  />
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>

      {/* IV. Glossary: index cards that turn over */}
      <Band tone="charcoal" id="glossary" sx={{ ...anchor, pb: "clamp(64px, 8vw, 104px)" }}>
        <Head label="Terms you will hear" title="A short glossary." />
        <GlossaryCards terms={TERMS} />
      </Band>

      <Brief
        title="Seeing one of these signs?"
        body="Describe what you found. We will tell you what to preserve and whether an investigation is worth the cost."
      />
    </>
  );
}
