"use client";

import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A section that turns charcoal while it holds the upper half of the screen.
 * It swaps the theme's colour variables for its own subtree, so the MUI
 * components inside follow without extra code.
 */
export default function Shift({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), {
      rootMargin: "0px 0px -45% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box
      component="section"
      ref={ref}
      data-on={on ? "true" : "false"}
      sx={[
        {
          transition: "background-color 700ms cubic-bezier(0.2, 0.7, 0.2, 1), color 700ms cubic-bezier(0.2, 0.7, 0.2, 1)",
          bgcolor: "background.default",
          color: "text.primary",
        },
        on && {
          "--mui-palette-text-primary": "#f5f1e8",
          "--mui-palette-text-secondary": "rgba(245, 241, 232, 0.74)",
          "--mui-palette-ezra-muted": "rgba(245, 241, 232, 0.5)",
          "--mui-palette-ezra-rule": "rgba(245, 241, 232, 0.22)",
          "--mui-palette-primary-main": "#f5f1e8",
          bgcolor: "ezra.charcoal",
          color: "#f5f1e8",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
