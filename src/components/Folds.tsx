"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Plus } from "./Faq";

type Fold = { title: string; body?: string; list?: string[] };

/**
 * Phones: a chapter's contents as rows that open on tap, one at a time.
 * "label" titles are small green capitals (list groups); "serif" titles read as headings (entries).
 */
export default function Folds({ items, titles = "label" }: { items: Fold[]; titles?: "label" | "serif" }) {
  const [open, setOpen] = useState<string | false>(false);

  return (
    <Box sx={{ px: "var(--gutter)", py: 1 }}>
      {items.map((it, i) => (
        <Accordion
          key={it.title}
          expanded={open === it.title}
          onChange={(_, isOpen) => setOpen(isOpen ? it.title : false)}
          sx={{ borderBottom: i === items.length - 1 ? 0 : 1, borderColor: "ezra.rule" }}
        >
          <AccordionSummary
            expandIcon={<Plus />}
            sx={{
              "& .MuiAccordionSummary-content": { my: "20px", pr: 2 },
              "& .MuiAccordionSummary-expandIconWrapper": { color: "primary.main" },
            }}
          >
            {titles === "label" ? (
              <Typography variant="overline" component="span" sx={{ color: "primary.main" }}>
                {it.title}
              </Typography>
            ) : (
              <Typography variant="h3" component="span" sx={{ fontSize: 20, lineHeight: 1.3 }}>
                {it.title}
              </Typography>
            )}
          </AccordionSummary>
          <AccordionDetails sx={{ pr: 0, pb: 2 }}>
            {it.body && (
              <Typography sx={{ color: "text.secondary", lineHeight: 1.6, pb: 1 }}>{it.body}</Typography>
            )}
            {it.list && (
              <Box component="ul" sx={{ borderTop: 1, borderColor: "primary.main" }}>
                {it.list.map((item) => (
                  <Typography
                    component="li"
                    key={item}
                    sx={{ py: "12px", borderBottom: 1, borderColor: "divider", lineHeight: 1.5 }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
