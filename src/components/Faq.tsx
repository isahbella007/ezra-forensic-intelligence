"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";

type Props = {
  items: { q: string; a: string }[];
};

/** A plus sign that turns into a minus when its question is open. */
function Plus() {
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
export default function Faq({ items }: Props) {
  const [open, setOpen] = useState<string | false>(false);

  return (
    <Box sx={{ borderTop: 1, borderColor: "text.primary" }}>
      {items.map((f) => (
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
            <Typography variant="h3" component="span" sx={{ fontSize: 21, lineHeight: 1.3 }}>
              {f.q}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography sx={{ maxWidth: "40em", color: "text.secondary" }}>{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
