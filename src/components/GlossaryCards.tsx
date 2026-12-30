"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { useState } from "react";

type Term = { term: string; def: string };
const serif = "var(--font-serif), Georgia, serif";

/** A plus that turns into a minus when the card is turned over. */
function Mark({ open }: { open: boolean }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "relative",
        width: 14,
        height: 14,
        flex: "none",
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: 0,
          width: "100%",
          height: "1.5px",
          bgcolor: "currentColor",
          transition: "transform 300ms",
        },
        "&::after": { transform: open ? "rotate(0deg)" : "rotate(90deg)" },
      }}
    />
  );
}

/** The glossary as index cards: the term on the front, its meaning on the back. Tap to turn. */
export default function GlossaryCards({ terms }: { terms: Term[] }) {
  // Every card starts turned to its meaning; a tap shows the term on its own.
  const [front, setFront] = useState<Record<string, boolean>>({});

  return (
    <Box
      component="ul"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" },
        gap: { xs: "12px", md: "20px" },
      }}
    >
      {terms.map((t, i) => {
        const open = !front[t.term];
        const face = {
          gridArea: "1 / 1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 3,
          p: { xs: "22px 22px 24px", md: "28px 28px 30px" },
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        } as const;
        return (
          <Box component="li" key={t.term} sx={{ perspective: "1400px" }}>
            <ButtonBase
              component="div"
              role="button"
              tabIndex={0}
              aria-expanded={open}
              onClick={() => setFront((s) => ({ ...s, [t.term]: open }))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFront((s) => ({ ...s, [t.term]: open }));
                }
              }}
              sx={{
                display: "grid",
                width: "100%",
                minHeight: { xs: 176, md: 236 },
                textAlign: "left",
                alignItems: "stretch",
                transformStyle: "preserve-3d",
                transition: "transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1)",
                transform: open ? "rotateY(180deg)" : "none",
                "&:hover .front": { borderColor: "text.primary" },
                "&:hover .front .mark": { color: "text.primary" },
              }}
            >
              {/* Front: the term */}
              <Box
                className="front"
                sx={{ ...face, border: 1, borderColor: "ezra.rule", transition: "border-color 250ms" }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="overline" component="span" sx={{ color: "text.primary", lineHeight: 1 }}>
                    {String(i + 1).padStart(2, "0")}
                  </Typography>
                  <Box className="mark" sx={{ color: "text.secondary", transition: "color 250ms" }}>
                    <Mark open={open} />
                  </Box>
                </Box>
                <Typography
                  component="span"
                  sx={{ fontFamily: serif, fontSize: { xs: 26, md: 30 }, lineHeight: 1.1, letterSpacing: "-0.01em", maxWidth: "9em" }}
                >
                  {t.term}
                </Typography>
              </Box>

              {/* Back: what it means */}
              <Box
                sx={{
                  ...face,
                  transform: "rotateY(180deg)",
                  // Meanings start at the same height on every card, so each row reads level
                  justifyContent: "flex-start",
                  gap: { xs: 3, md: 4 },
                  bgcolor: "primary.main",
                  color: "ezra.ivory",
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
                  <Typography
                    variant="overline"
                    component="span"
                    aria-hidden="true"
                    sx={{ color: "rgba(245, 241, 232, 0.65)", lineHeight: 1.4 }}
                  >
                    {t.term}
                  </Typography>
                  <Mark open={open} />
                </Box>
                <Typography
                  component="span"
                  sx={{ fontFamily: serif, fontSize: { xs: 19, md: 21 }, lineHeight: 1.4, color: "ezra.ivory" }}
                >
                  {t.def}
                </Typography>
              </Box>
            </ButtonBase>
          </Box>
        );
      })}
    </Box>
  );
}
