"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Added } from "./ui";

type Props = {
  items: { q: string; a: string; added?: boolean; more?: string }[];
  /** Show 01, 02… beside each question, with the answer lined up under the question. */
  numbered?: boolean;
};

/** A plus sign that turns into a minus when its question is open. */
export function Plus() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "relative",
        width: 14,
        height: 14,
        "&::before, &::after": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: 0,
          width: "100%",
          height: "1.5px",
          bgcolor: "currentColor",
          transition: "transform 250ms",
        },
        "&::after": { transform: "rotate(90deg)" },
        ".Mui-expanded &::after": { transform: "rotate(0deg)" },
      }}
    />
  );
}

/** Questions that open one at a time. */
export default function Faq({ items, numbered = false }: Props) {
  const [open, setOpen] = useState<string | false>(false);

  return (
    <Box sx={{ borderTop: 1, borderColor: "text.primary" }}>
      {items.map((f, i) => (
        <Accordion
          key={f.q}
          expanded={open === f.q}
          onChange={(_, isOpen) => setOpen(isOpen ? f.q : false)}
        >
          <AccordionSummary
            expandIcon={<Plus />}
            sx={{
              gap: 3,
              "& .MuiAccordionSummary-expandIconWrapper": { color: "text.primary" },
              "&:hover": { color: "primary.main" },
            }}
          >
            {numbered && (
              <Typography
                variant="overline"
                component="span"
                aria-hidden="true"
                sx={{ flex: "none", width: { xs: 40, md: 72 }, pt: "6px", color: "text.primary", lineHeight: 1.6 }}
              >
                {String(i + 1).padStart(2, "0")}
              </Typography>
            )}
            <Typography variant="h3" component="span" sx={{ fontSize: numbered ? { xs: 20, md: 24 } : 21, lineHeight: 1.3 }}>
              {f.added ? <Added>{f.q}</Added> : f.q}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={numbered ? { pl: { xs: "40px", md: "72px" } } : undefined}>
            <Typography sx={{ maxWidth: "40em", color: "text.secondary" }}>
              {f.added ? <Added>{f.a}</Added> : f.a}
              {f.more && (
                <>
                  {" "}
                  <Added>{f.more}</Added>
                </>
              )}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
