"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useEffect, useRef } from "react";
import { Added, showCopy, TextLink, type Copy } from "@/components/ui";
import { EDGE, HEADER } from "@/theme";

// Wording from the content document. Do not edit. `added` marks copy from client feedback.
const SERVICES: { slug: string; title: Copy; body: Copy }[] = [
  {
    slug: "forensic-accounting",
    title: "Forensic accounting investigations",
    body: "Fraud, embezzlement, kickbacks, false billing and misuse of funds. We reconstruct the transactions, identify who benefited and document each step so it holds up under scrutiny.",
  },
  {
    slug: "ai-analysis",
    title: "AI-assisted evidence analysis",
    body: "Machine learning and language analysis screen ledgers, emails and contracts for patterns a manual review would take months to find. Every finding is checked by a person before it appears in a report.",
  },
  {
    slug: "deepfake-verification",
    title: "Deepfake and digital media verification",
    body: "Voice clones, altered documents and synthetic video now show up in payment fraud and litigation. We examine the material, explain what we found and state how confident we are.",
  },
  {
    slug: "due-diligence",
    title: "Due diligence and open-source intelligence",
    body: "Background research on counterparties, executives and beneficial owners, using public records and open sources, before you sign, invest or settle.",
  },
  {
    slug: "expert-witness",
    title: "Expert witness testimony",
    body: "When a case turns on financial evidence, we provide an independent expert opinion for depositions, hearings, arbitration and trial. The opinion rests on the records, the method is disclosed and it goes no further than the evidence supports.",
  },
  {
    slug: "business-valuation",
    title: { added: "Business valuation" },
    body: {
      added:
        "A documented opinion of what a business is worth, for a sale, buyout, divorce or dispute. We set out the records, the method and the assumptions behind the figure.",
    },
  },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/**
 * Practice areas that slide sideways while the page scrolls down.
 * On narrow screens, or with reduced motion, they simply stack.
 */
export default function ServiceRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const wide = window.matchMedia("(min-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (section.dataset.pinned !== "true") return;
      const top = section.getBoundingClientRect().top;
      const p = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };

    const measure = () => {
      const pinned = wide.matches && !reduce.matches;
      section.dataset.pinned = String(pinned);
      if (!pinned) {
        section.style.height = "";
        track.style.transform = "";
        return;
      }
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${distance + window.innerHeight}px`;
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, []);

  const serif = "var(--font-serif), Georgia, serif";
  const column = { flex: "none", display: "flex", flexDirection: "column" } as const;
  const panel = {
    ...column,
    width: { xs: "auto", md: "min(500px, 40vw)" },
    p: { xs: "32px 0 0", md: "8px 56px 8px 40px" },
    mt: { xs: "40px", md: 0 },
    borderLeft: { md: 1 },
    borderTop: { xs: 1, md: 0 },
    borderColor: { xs: "ezra.rule", md: "ezra.rule" },
  } as const;

  return (
    <Box
      component="section"
      id="services"
      ref={sectionRef}
      aria-label="Practice areas"
      sx={{
        position: "relative",
        bgcolor: "background.default",
        '&[data-pinned="true"] .rail-sticky': {
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        },
        '&[data-pinned="true"] .rail-progress': { display: "block" },
      }}
    >
      <Box className="rail-sticky" sx={{ position: "relative" }}>
        <Box
          ref={trackRef}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "stretch",
            willChange: "transform",
            p: { xs: "88px var(--gutter)", md: `${HEADER + 32}px 0 72px` },
            pl: { md: EDGE.replace("100%", "100vw") },
          }}
        >
          <Box
            sx={{
              ...column,
              justifyContent: "center",
              width: { xs: "auto", md: "min(460px, 38vw)" },
              pr: { md: "72px" },
              mb: { xs: 3, md: 0 },
            }}
          >
            <Typography variant="overline" component="p" sx={{ color: "text.secondary" }}>
              What we do
            </Typography>
            <Typography variant="h2" sx={{ mt: "18px", fontSize: "clamp(34px, 3.6vw, 52px)", lineHeight: 1.06 }}>
              <Added>Six</Added> practice areas, one evidence trail.
            </Typography>
            <Box
              aria-hidden="true"
              sx={{ display: { xs: "none", md: "block" }, mt: "40px", fontSize: 13, color: "ezra.muted" }}
            >
              <Box component="span" sx={{ display: "inline-block", animation: "nudge 1.8s ease-in-out infinite" }}>
                →
              </Box>
            </Box>
          </Box>

          {SERVICES.map((s, i) => (
            <Box component="article" key={s.slug} sx={panel}>
              <Box
                component="span"
                aria-hidden="true"
                sx={{ fontFamily: serif, fontSize: { xs: 44, md: 64 }, lineHeight: 1, color: "text.primary" }}
              >
                {ROMAN[i]}
              </Box>
              <Typography variant="h3" sx={{ mt: "28px", fontSize: "clamp(28px, 2.6vw, 38px)", lineHeight: 1.1 }}>
                {showCopy(s.title)}
              </Typography>
              <Typography sx={{ mt: "20px", color: "text.secondary" }}>{showCopy(s.body)}</Typography>
            </Box>
          ))}

          <Box sx={{ ...panel, width: "auto", justifyContent: "center", mr: { md: "var(--gutter)" }, pr: { md: 0 } }}>
            <TextLink href="/services" sx={{ alignSelf: "flex-start", mt: { xs: 0, md: "28px" } }}>
              Read the full service descriptions →
            </TextLink>
          </Box>
        </Box>

        <Box
          className="rail-progress"
          aria-hidden="true"
          sx={{
            display: "none",
            position: "absolute",
            left: EDGE.replace("100%", "100vw"),
            right: EDGE.replace("100%", "100vw"),
            bottom: 40,
            height: "1px",
            bgcolor: "ezra.rule",
          }}
        >
          <Box
            ref={barRef}
            component="span"
            sx={{ display: "block", height: "100%", bgcolor: "text.primary", transform: "scaleX(0)", transformOrigin: "left" }}
          />
        </Box>
      </Box>
    </Box>
  );
}
