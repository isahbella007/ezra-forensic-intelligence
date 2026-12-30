import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Brief from "@/components/Brief";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Bullets, Kicker, Section, Sticky } from "@/components/ui";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Straight answers before you call.",
};

/* All wording on this page comes from the content PDF. Do not add to it.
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
      <PageHero label="Frequently asked questions" title="Straight answers before you call." />

      <Section>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.5fr) minmax(0, 1fr)" },
            gap: "56px clamp(40px, 6vw, 112px)",
            alignItems: "start",
          }}
        >
          <Faq items={FAQS} />

          <Box component="aside">
            <Sticky>
              <Reveal sx={{ pt: "20px", borderTop: 1, borderColor: "text.primary" }}>
                <Kicker>Before the first call</Kicker>
                <Typography variant="h2" sx={{ mt: 2, mb: 3, fontSize: 26, lineHeight: 1.2 }}>
                  Helpful to have, though not required.
                </Typography>
                <Bullets items={READY} sx={{ "& li": { fontSize: 15 } }} />
              </Reveal>
            </Sticky>
          </Box>
        </Box>
      </Section>

      <Brief
        title="Ready to talk it through?"
        body="Send a few sentences and we will reply within one business day to set up a call and prepare your quote."
      />
    </>
  );
}
