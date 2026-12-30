import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Bullets, Kicker, Placeholder, Section } from "@/components/ui";
import { CTA, OFFICE, PENDING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you are dealing with and how soon you need an answer. We reply within one business day, in English or French, and the first conversation costs nothing.",
};

/* All wording on this page comes from the content PDF. Do not add to it.
   Agreed changes: the free 25-minute consultation replaces "Get a quote or
   book a call" and the 20-minute call; the link to pricing is left out. */
const NEXT = [
  "We reply within one business day to set a call.",
  "On the call we listen, ask questions and tell you if we can help.",
  "You receive a written scope, a fee estimate and a timeline. There is no obligation to proceed.",
  "If you proceed, an engagement letter sets the terms, and work begins.",
];

const READY = [
  "A short timeline of events",
  "Names of the people and companies involved",
  "The kinds of records that exist",
  "Your attorney's name, if you have one",
];

/** One block of the sidebar: a label under a dark rule. */
function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal
      sx={{
        display: "grid",
        gap: 1,
        pt: "20px",
        borderTop: 1,
        borderColor: "text.primary",
        fontSize: 15,
        color: "text.secondary",
      }}
    >
      <Kicker sx={{ mb: "4px" }}>{label}</Kicker>
      {children}
    </Reveal>
  );
}

const optionSx = {
  pr: { sm: "clamp(24px, 4vw, 64px)" },
} as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={`${CTA.label.replace("-", "\u2011")}.`}
        lede="Tell us what you are dealing with and how soon you need an answer. We reply within one business day, in English or French, and the first conversation costs nothing."
      />

      <Section tight id="book">
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
          <Reveal sx={optionSx}>
            <Typography variant="h2" sx={{ fontSize: "clamp(28px, 2.8vw, 38px)", lineHeight: 1.15 }}>
              Prefer to talk first?
            </Typography>
            <Typography sx={{ mt: "14px", maxWidth: "30em", color: "text.secondary" }}>
              Book a free 25-minute confidential call. We listen, ask questions and tell you how we
              would begin.
            </Typography>
            <Box sx={{ mt: "28px" }}>
              <Placeholder>{PENDING.scheduling}</Placeholder>
            </Box>
          </Reveal>
          <Reveal
            sx={{
              mt: { xs: 5, sm: 0 },
              pt: { xs: 5, sm: 0 },
              pl: { sm: "clamp(24px, 4vw, 64px)" },
              borderTop: { xs: 1, sm: 0 },
              borderLeft: { xs: 0, sm: 1 },
              borderColor: { xs: "ezra.rule", sm: "ezra.rule" },
            }}
          >
            <Typography variant="h2" sx={{ fontSize: "clamp(28px, 2.8vw, 38px)", lineHeight: 1.15 }}>
              Want a written quote?
            </Typography>
            <Typography sx={{ mt: "14px", maxWidth: "30em", color: "text.secondary" }}>
              Complete the form below. After a short call to confirm the facts, you receive a
              written scope and fee estimate.
            </Typography>
          </Reveal>
        </Box>
      </Section>

      <Section alt id="form">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.5fr) minmax(0, 1fr)" },
            gap: "64px clamp(40px, 6vw, 112px)",
            alignItems: "start",
          }}
        >
          <Reveal>
            <ContactForm />
          </Reveal>

          <Box component="aside" sx={{ display: "grid", gap: 4 }}>
            <Block label="Office">
              <Box component="address" sx={{ display: "grid", fontStyle: "normal", color: "text.primary" }}>
                {OFFICE.name}
                {OFFICE.lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </Box>
              <Typography sx={{ fontSize: 14, color: "ezra.muted" }}>Meetings by appointment.</Typography>
            </Block>

            <Block label="Reach us directly">
              <p>
                <Placeholder>{PENDING.email}</Placeholder>
              </p>
              <p>
                <Placeholder>{PENDING.phone}</Placeholder>
              </p>
              <Typography sx={{ fontSize: 14, color: "ezra.muted" }}>
                Eastern Time. International callers welcome.
              </Typography>
            </Block>

            <Block label="What happens next">
              <Box component="ol" sx={{ display: "grid", gap: "12px" }}>
                {NEXT.map((n, i) => (
                  <Box component="li" key={n} sx={{ display: "grid", gridTemplateColumns: "24px 1fr" }}>
                    <Box component="span" sx={{ color: "ezra.muted" }}>
                      {i + 1}.
                    </Box>
                    {n}
                  </Box>
                ))}
              </Box>
            </Block>

            <Block label="Helpful to have ready">
              <Bullets items={READY} sx={{ "& li": { fontSize: 15 } }} />
            </Block>
          </Box>
        </Box>
      </Section>
    </>
  );
}
