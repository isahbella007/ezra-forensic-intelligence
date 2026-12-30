"use client";

import Box, { type BoxProps } from "@mui/material/Box";
import { useEffect, useRef, useState } from "react";

type RevealProps = Omit<BoxProps, "component" | "ref"> & {
  as?: "div" | "li" | "article" | "section" | "ol" | "ul" | "figure";
  delay?: number;
};

/** Fades and lifts its content into place the first time it scrolls into view. */
export default function Reveal({ as = "div", delay = 0, sx, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      component={as}
      data-revealed={visible ? "true" : "false"}
      {...rest}
      sx={[
        {
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(12px)",
          transition: "opacity 600ms cubic-bezier(0.2, 0.7, 0.2, 1), transform 600ms cubic-bezier(0.2, 0.7, 0.2, 1)",
          transitionDelay: `${delay}ms`,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
