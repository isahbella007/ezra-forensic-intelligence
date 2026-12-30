import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import ServiceRail from "@/components/home/ServiceRail";
import Shift from "@/components/home/Shift";
import { Added, Kicker, RuleGrid, RuleItem, SECTION_Y, Section, Split, Sticky, TextLink, Title } from "@/components/ui";
import { CTA } from "@/lib/site";

/*
 * All wording on this page comes from docs/EZRA Forensic Intelligence Website.pdf.
 * Do not reword it. The agreed changes are the call to action (a free 25-minute
 * consultation instead of "Get a quote or book a call") and copy added from
 * client feedback, which is wrapped in <Added>.
 */

const CREDENTIALS = [
  "MS Forensic Accounting",
  "Certified Fraud Examiner (CFE)",
  "Certified Defense Financial Manager (CDFM)",
  "Project Management Professional (PMP)",
];

const AUDIENCES: { title: string; body: string; added?: boolean }[] = [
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
  {
    title: "Individuals and families",
    body: "Locating assets, tracing funds and documenting financial facts in divorce, estate and inheritance matters.",
    added: true,
  },
  {
    title: "Business owners",
    body: "Business valuation for a sale, buyout or dispute, and reviews of suspected theft or misuse of company funds.",
    added: true,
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

const rise = (delay: number) => ({ animation: `rise 1s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}s both` });
const ivoryDim = "rgba(245, 241, 232, 0.72)";

export default function Home() {
  return (
    <>
      {/* ---------- Opening ---------- */}
      <Box component="section" sx={{ pt: "calc(var(--header) + 24px)", pb: "clamp(72px, 9vw, 120px)" }}>
        <Container>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "minmax(0, 2.2fr) minmax(0, 1fr)" },
              gap: "48px clamp(40px, 5vw, 72px)",
              alignItems: "end",
              mt: "clamp(48px, 6vw, 80px)",
            }}
          >
            <div>
              <Kicker sx={{ mb: 3 }}>Financial crime investigations · Washington, DC and worldwide</Kicker>
              <Typography
                variant="h1"
                sx={{ fontSize: "clamp(48px, 5.8vw, 88px)", lineHeight: 0.98, ...rise(0) }}
              >
                Financial crime,
                <br />
                traced to its source.
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ mt: 4, maxWidth: "32em", color: "text.secondary", ...rise(0.15) }}
              >
                EZRA Forensic Intelligence pairs forensic accounting with AI-assisted analysis to
                investigate fraud, misuse of funds and financial misconduct for attorneys,
                government contractors and corporate leadership.{" "}
                <Added>
                  We also serve individuals and business owners, including those who need a
                  business valuation. We work across borders, in English and French.
                </Added>
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "16px 32px",
                  mt: 5,
                  ...rise(0.25),
                }}
              >
                <Button href={CTA.href}>{CTA.label}</Button>
                <Link
                  href="#services"
                  sx={{
                    pb: "3px",
                    fontSize: 15,
                    fontWeight: 500,
                    borderBottom: 1,
                    borderColor: "ezra.rule",
                    "&:hover": { borderColor: "text.primary" },
                  }}
                >
                  See our services
                </Link>
              </Box>
            </div>

            {/* Photo placeholder; hidden on phones */}
            <Box
              aria-hidden="true"
              sx={{
                display: { xs: "none", sm: "grid" },
                placeItems: "center",
                position: "relative",
                overflow: "hidden",
                height: { md: "100%" },
                minHeight: { md: 380 },
                maxWidth: { xs: 380, md: "none" },
                aspectRatio: { xs: "4 / 5", md: "auto" },
                background:
                  "radial-gradient(ellipse at 30% 25%, rgba(255, 255, 255, 0.35), transparent 60%), linear-gradient(160deg, #cfc8ba, #a9a291)",
                animation: "fade 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both",
              }}
            >
              <Box
                component="span"
                sx={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(26, 26, 23, 0.55)" }}
              >
                Photograph to come
              </Box>
            </Box>
          </Box>

          {/* Credentials: label and four credentials share one row */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.8fr) minmax(0, 4fr)" },
              mt: "clamp(56px, 7vw, 88px)",
              borderTop: 1,
              borderColor: "ezra.rule",
              fontSize: 15,
            }}
          >
            <Typography sx={{ pt: "22px", pr: 3, fontSize: 15, color: "text.secondary" }}>
              Led by a principal holding
            </Typography>
            <Box
              component="ul"
              sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, rowGap: { xs: 1, md: 0 } }}
            >
              {CREDENTIALS.map((c, i) => (
                <Typography
                  component="li"
                  key={c}
                  sx={{
                    fontSize: 15,
                    pt: { xs: "12px", md: "22px" },
                    pb: "4px",
                    px: 3,
                    borderLeft: 1,
                    borderColor: "ezra.rule",
                    ...(i % 2 === 0 && { pl: { xs: 0, md: 3 }, borderLeft: { xs: 0, md: 1 } }),
                    // After the responsive border, so the colour is not reset by it
                    borderLeftColor: { xs: "ezra.rule", md: "ezra.rule" },
                  }}
                >
                  {c}
                </Typography>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ---------- Who we work with ---------- */}
      <Box component="section" sx={{ py: "clamp(96px, 12vw, 168px)", color: "ezra.ivory", bgcolor: "primary.main" }}>
        <Container>
          <Reveal
            sx={{
              display: "grid",
              // Same three columns as the list below: heading over the first two, sentence over the last
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
              columnGap: "clamp(32px, 3vw, 40px)",
              // The sentence's first line sits on the heading's first baseline
              alignItems: "baseline",
            }}
          >
            <Kicker sx={{ gridColumn: { md: "1 / -1" }, color: "rgba(245, 241, 232, 0.65)" }}>Who we work with</Kicker>
            <Typography
              variant="h2"
              sx={{ gridColumn: { md: "span 2" }, mt: "28px", maxWidth: "22em", fontSize: "clamp(30px, 3.6vw, 52px)", lineHeight: 1.15 }}
            >
              Investigations built for the people who have to act on the findings.
            </Typography>
            <Typography sx={{ mt: { xs: "24px", md: 0 }, maxWidth: "30em", fontSize: 17, color: ivoryDim }}>
              Whether the audience is a judge, an audit committee or a federal contracting officer,
              the work product has to be accurate, documented and easy to follow.
            </Typography>
          </Reveal>

          <RuleGrid columns={{ xs: 1, sm: 2, md: 3 }} sx={{ mt: "clamp(72px, 9vw, 120px)" }}>
            {AUDIENCES.map((a) => (
              <RuleItem key={a.title} rows={2} sx={{ borderColor: "rgba(245, 241, 232, 0.3)" }}>
                <Typography variant="h3">{a.added ? <Added>{a.title}</Added> : a.title}</Typography>
                <Typography variant="body2" sx={{ mt: "14px", color: ivoryDim }}>
                  {a.added ? <Added>{a.body}</Added> : a.body}
                </Typography>
              </RuleItem>
            ))}
          </RuleGrid>
        </Container>
      </Box>

      <ServiceRail />

      {/* ---------- Warning signs: turns charcoal while it holds the screen ---------- */}
      <Shift sx={{ py: SECTION_Y }}>
        <Container>
          <Split sx={{ gridTemplateColumns: { md: "minmax(0, 0.9fr) minmax(0, 1.2fr)" }, gap: "56px clamp(40px, 7vw, 120px)" }}>
            <Sticky>
              <Kicker>Warning signs</Kicker>
              <Title>Six signs that a quiet question deserves a closer look.</Title>
              <Typography sx={{ mt: 3, maxWidth: "28em", color: "text.secondary" }}>
                A warning sign is not proof. Many have innocent explanations, and an early,
                confidential review is the fastest way to find out which.
              </Typography>
              <TextLink href="/resources">See more warning signs and what to do in the first 48 hours →</TextLink>
            </Sticky>
            <Box
              component="ol"
              sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: "48px 40px" }}
            >
              {SIGNS.map(([title, body], i) => (
                <Reveal as="li" key={title} sx={{ pt: "18px", borderTop: 1, borderColor: "ezra.rule" }}>
                  <Box
                    component="span"
                    sx={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: 40, lineHeight: 1, color: "text.primary" }}
                  >
                    {i + 1}
                  </Box>
                  <Typography variant="h3" sx={{ mt: "14px", fontSize: 21 }}>
                    {title}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: "10px", color: "text.secondary" }}>
                    {body}
                  </Typography>
                </Reveal>
              ))}
            </Box>
          </Split>
        </Container>
      </Shift>

      {/* ---------- How an engagement runs ---------- */}
      <Section alt>
        <Box sx={{ mb: "clamp(48px, 6vw, 80px)" }}>
          <Kicker>How an engagement runs</Kicker>
          <Title>Five stages, each one documented.</Title>
          <Typography sx={{ mt: 3, maxWidth: "36em", color: "text.secondary" }}>
            When you want it, we work at the direction of your counsel, so decisions about
            privilege stay with your attorney.
          </Typography>
        </Box>
        <RuleGrid component="ol" columns={{ xs: 1, sm: 2, md: 5 }} sx={{ columnGap: "32px" }}>
          {STAGES.map(([title, body], i) => (
            <RuleItem key={title} rows={3}>
              <Typography variant="overline" component="span" sx={{ color: "text.primary", letterSpacing: "0.14em" }}>
                Stage {i + 1}
              </Typography>
              <Typography variant="h3" sx={{ mt: "12px" }}>
                {title}
              </Typography>
              <Typography variant="body2" sx={{ mt: "10px", color: "text.secondary" }}>
                {body}
              </Typography>
            </RuleItem>
          ))}
        </RuleGrid>
        <TextLink href="/resources#engagements" sx={{ mt: "clamp(48px, 5vw, 64px)" }}>
          <Added>See example cases and what you receive →</Added>
        </TextLink>
      </Section>

      {/* ---------- Why EZRA ---------- */}
      <Section>
        <Split sx={{ gridTemplateColumns: { md: "minmax(0, 0.9fr) minmax(0, 1.2fr)" }, gap: "56px clamp(40px, 7vw, 120px)" }}>
          <div>
            <Kicker>Why EZRA</Kicker>
            <Title>Auditor-grade discipline with modern tools.</Title>
          </div>
          <Box component="ul" sx={{ borderTop: 1, borderColor: "ezra.rule" }}>
            {WHY.map(([title, body]) => (
              <Reveal as="li" key={title} sx={{ py: "28px", borderBottom: 1, borderColor: "ezra.rule" }}>
                <Typography variant="h4">{title}</Typography>
                <Typography sx={{ mt: "10px", maxWidth: "34em", color: "text.secondary" }}>{body}</Typography>
              </Reveal>
            ))}
          </Box>
        </Split>
      </Section>

      {/* ---------- Common questions ---------- */}
      <Section alt>
        {/* Phones: label, questions, then the link. Wide: label and link on the left, questions on the right. */}
        <Split
          sx={{
            gridTemplateColumns: { md: "minmax(0, 0.9fr) minmax(0, 1.2fr)" },
            gridTemplateAreas: { xs: '"label" "questions" "link"', md: '"label questions" "link questions"' },
            gridTemplateRows: { md: "auto 1fr" },
            gap: { xs: "32px", md: "0 clamp(40px, 7vw, 120px)" },
          }}
        >
          <Kicker sx={{ gridArea: "label" }}>Common questions</Kicker>
          <Box sx={{ gridArea: "questions" }}>
            <Faq items={QUESTIONS} />
          </Box>
          <TextLink href="/faq" sx={{ gridArea: "link", justifySelf: "start", mt: { xs: 0, md: "36px" } }}>
            Read all questions and answers →
          </TextLink>
        </Split>
      </Section>

      {/* ---------- Close ---------- */}
      <Section>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.2fr) minmax(0, 1fr)" },
            gap: "32px clamp(40px, 6vw, 96px)",
            alignItems: "start",
            pt: "40px",
            borderTop: 1,
            borderColor: "text.primary",
          }}
        >
          <Title sx={{ mt: 0, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.06 }}>Tell us what you are seeing.</Title>
          <div>
            <Typography sx={{ maxWidth: "28em", color: "text.secondary" }}>
              The first conversation is confidential. We will tell you plainly whether an
              investigation makes sense and what it would involve.
            </Typography>
            <Button href={CTA.href} sx={{ mt: 4 }}>
              {CTA.label}
            </Button>
          </div>
        </Box>
      </Section>
    </>
  );
}
