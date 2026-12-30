"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import { useEffect, useState } from "react";

type Item = { slug: string; title: string; numeral: string };

/**
 * The services page's table of contents. Sticks beside the chapters and marks
 * the one being read; each entry jumps to its chapter.
 */
export default function ServiceIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.slug);

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = items.find((it) => seen.get(it.slug));
        if (first) setActive(first.slug);
      },
      // A thin band across the upper middle of the screen decides which chapter is "current".
      { rootMargin: "-35% 0px -60% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <Box component="nav" aria-label="Practice areas" sx={{ borderTop: 1, borderColor: "text.primary" }}>
      <Box component="ol">
        {items.map((it) => {
          const on = it.slug === active;
          return (
            <Box component="li" key={it.slug} sx={{ borderBottom: 1, borderColor: "ezra.rule" }}>
              <Link
                href={`#${it.slug}`}
                aria-current={on ? "true" : undefined}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "40px 1fr",
                  alignItems: "baseline",
                  py: "14px",
                  pl: on ? "12px" : 0,
                  fontSize: 15,
                  lineHeight: 1.4,
                  color: on ? "text.primary" : "ezra.muted",
                  borderLeft: "2px solid",
                  borderLeftColor: on ? "primary.main" : "transparent",
                  transition: "color 250ms, padding 250ms, border-color 250ms",
                  "&:hover": { color: "text.primary" },
                }}
              >
                <Box component="span" sx={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: 17 }}>
                  {it.numeral}
                </Box>
                <span>{it.title}</span>
              </Link>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
