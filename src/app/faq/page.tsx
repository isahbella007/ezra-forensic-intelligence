import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Brief from "@/components/Brief";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import { Kicker, Section } from "@/components/ui";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Straight answers before you call.",
};

/* All wording on this page comes from the content PDF. Do not reword it.
   Questions added from client feedback are marked `added` in lib/site.ts.
   The PDF's pricing sections are left out at the client's request. */
const READY = [
  "A short timeline of what happened and when you noticed it",
  "The names of the people, companies and accounts involved",
  "The kinds of records that exist, and where they are kept",
  "Any deadline, such as a filing date, hearing or audit",
  "The name of your attorney, if you have one",
  "Who already knows about the concern",
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        tone="green"
        label="Frequently asked questions"
        title="Straight answers before you call."
        aside={<Checklist />}
      />

      <Section alt>
        <Faq numbered items={FAQS} />
      </Section>

      <Brief
        title="Ready to talk it through?"
        body="Send a few sentences and we will reply within one business day to set up a call and prepare your quote."
      />
    </>
  );
}

/** The hero's right column: what to have ready, set as a checklist. */
function Checklist() {
  return (
    <Box component="aside" sx={{ pt: "20px", borderTop: "1px solid rgba(245, 241, 232, 0.4)" }}>
      <Kicker>Before the first call</Kicker>
      <Typography sx={{ mt: "12px", fontFamily: "var(--font-serif), Georgia, serif", fontSize: { xs: 22, md: 26 }, lineHeight: 1.25 }}>
        Helpful to have, though not required.
      </Typography>
      <Box component="ul" sx={{ mt: 2 }}>
        {READY.map((item) => (
          <Typography
            component="li"
            key={item}
            sx={{
              display: "flex",
              alignItems: "baseline",
              gap: "14px",
              py: "11px",
              borderBottom: "1px solid rgba(245, 241, 232, 0.16)",
              fontSize: 15,
              lineHeight: 1.5,
              color: "text.secondary",
              // A small open box, like a form to fill in
              "&::before": {
                content: '""',
                flex: "none",
                width: 11,
                height: 11,
                border: "1px solid rgba(245, 241, 232, 0.6)",
                transform: "translateY(1px)",
              },
            }}
          >
            {item}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}
