import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Kicker, Placeholder, Section } from "@/components/ui";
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

const serif = "var(--font-serif), Georgia, serif";

export default function ContactPage() {
  return (
    <>
      <PageHero
        tone="green"
        label="Contact"
        title={`${CTA.label.replace("-", "\u2011")}.`}
        lede="Tell us what you are dealing with and how soon you need an answer. We reply within one business day, in English or French, and the first conversation costs nothing."
        aside={<Options />}
      />

      {/* The form on a paper panel; how to reach us and what follows beside it */}
      <Section alt id="form">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.5fr) minmax(0, 1fr)" },
            gap: "64px clamp(40px, 6vw, 96px)",
            alignItems: "start",
          }}
        >
          <Reveal
            sx={{
              mx: { xs: "calc(-1 * var(--gutter))", sm: 0 },
              p: { xs: "36px var(--gutter)", sm: "clamp(32px, 4vw, 56px)" },
              bgcolor: "#faf7f0",
              borderTop: "3px solid",
              borderColor: "primary.main",
              boxShadow: { sm: "0 30px 60px -40px rgba(26, 26, 23, 0.35)" },
            }}
          >
            <ContactForm />
          </Reveal>

          <Box component="aside" sx={{ display: "grid", gap: 5 }}>
            <Block label="Office">
              <Box component="address" sx={{ display: "grid", fontStyle: "normal", fontFamily: serif, fontSize: 19, lineHeight: 1.45, color: "text.primary" }}>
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
              <Box component="ol">
                {NEXT.map((n, i) => (
                  <Box
                    component="li"
                    key={n}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "36px 1fr",
                      alignItems: "baseline",
                      py: "12px",
                      borderBottom: 1,
                      borderColor: "ezra.rule",
                      "&:last-of-type": { borderBottom: 0 },
                    }}
                  >
                    <Box component="span" aria-hidden="true" sx={{ fontFamily: serif, fontSize: 22, lineHeight: 1, color: "primary.main" }}>
                      {i + 1}
                    </Box>
                    {n}
                  </Box>
                ))}
              </Box>
            </Block>

            <Block label="Helpful to have ready">
              <Box component="ul">
                {READY.map((item) => (
                  <Box
                    component="li"
                    key={item}
                    sx={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "14px",
                      py: "9px",
                      // A small open box, like the checklist on the FAQ page
                      "&::before": {
                        content: '""',
                        flex: "none",
                        width: 11,
                        height: 11,
                        border: 1,
                        borderColor: "text.secondary",
                        transform: "translateY(1px)",
                      },
                    }}
                  >
                    {item}
                  </Box>
                ))}
              </Box>
            </Block>
          </Box>
        </Box>
      </Section>
    </>
  );
}

/** The hero's right column: the two ways to begin. The header button lands here. */
function Options() {
  const row = { py: "24px", borderBottom: "1px solid rgba(245, 241, 232, 0.24)" } as const;
  const heading = { fontFamily: serif, fontSize: "clamp(24px, 2.2vw, 30px)", lineHeight: 1.2 } as const;
  return (
    <Box id="book" sx={{ scrollMarginTop: "calc(var(--header) + 24px)", borderTop: "1px solid rgba(245, 241, 232, 0.4)" }}>
      <Box sx={row}>
        <Typography component="h2" sx={heading}>
          Prefer to talk first?
        </Typography>
        <Typography sx={{ mt: "10px", color: "text.secondary" }}>
          Book a free 25-minute confidential call. We listen, ask questions and tell you how we
          would begin.
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Placeholder>{PENDING.scheduling}</Placeholder>
        </Box>
      </Box>
      <Box sx={row}>
        <Typography component="h2" sx={heading}>
          Want a written quote?
        </Typography>
        <Typography sx={{ mt: "10px", color: "text.secondary" }}>
          Complete the form below. After a short call to confirm the facts, you receive a written
          scope and fee estimate.
        </Typography>
      </Box>
    </Box>
  );
}
