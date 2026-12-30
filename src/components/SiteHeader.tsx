"use client";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import Link from "@mui/material/Link";
import Toolbar from "@mui/material/Toolbar";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CTA, NAV } from "@/lib/site";
import { EDGE, HEADER } from "@/theme";

/** The full navigation fits from this width up; below it, the Menu button. */
const WIDE = "@media (min-width: 961px)";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after navigating.
  if (open && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(pathname);
  }

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((o) => !o);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        color="transparent"
        sx={(t) => ({
          zIndex: t.zIndex.drawer + 1,
          bgcolor: "rgba(245, 241, 232, 0.94)",
          backdropFilter: "blur(10px)",
          borderBottom: 1,
          borderColor: scrolled || open ? "divider" : "transparent",
          transition: "border-color 250ms",
          color: "text.primary",
        })}
      >
        <Toolbar disableGutters sx={{ minHeight: `${HEADER}px !important`, px: EDGE, gap: 2.5, [WIDE]: { gap: 5 } }}>
          <Link
            href="/"
            aria-label="EZRA Forensic Intelligence, home"
            sx={{ display: "flex", alignItems: "baseline", gap: "10px" }}
          >
            <Box component="span" sx={{ fontSize: 17, fontWeight: 600, letterSpacing: "0.12em" }}>
              EZRA
            </Box>
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" }, fontSize: 13, color: "ezra.muted" }}
            >
              Forensic Intelligence
            </Box>
          </Link>

          <Box
            component="nav"
            aria-label="Main"
            sx={{ ml: "auto", display: "none", [WIDE]: { display: "flex" }, gap: 4, fontSize: 15 }}
          >
            {NAV.map((item) => {
              const current = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  sx={{
                    color: current ? "text.primary" : "text.secondary",
                    transition: "color 200ms",
                    "&:hover": { color: "text.primary" },
                    textDecoration: current ? "underline" : "none",
                    textUnderlineOffset: "8px",
                    textDecorationThickness: "1px",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </Box>

          {/* Shown at every width; the bar is fixed, so it stays in view while scrolling */}
          <Button
            variant="outlined"
            href={CTA.href}
            onClick={() => setOpen(false)}
            sx={{ ml: "auto", whiteSpace: "nowrap", [WIDE]: { ml: 0 } }}
          >
            Book a call
          </Button>

          <Button
            variant="text"
            onClick={toggle}
            aria-expanded={open}
            aria-controls="site-menu"
            sx={{ [WIDE]: { display: "none" }, p: "8px 0", minWidth: 0, color: "text.primary", "&:hover, &.Mui-focusVisible": { bgcolor: "transparent" } }}
          >
            {open ? "Close" : "Menu"}
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        id="site-menu"
        anchor="top"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              top: `${HEADER}px`,
              height: `calc(100% - ${HEADER}px)`,
              px: "var(--gutter)",
              pt: 3,
              pb: 5,
              bgcolor: "background.default",
              display: "flex",
              flexDirection: "column",
              gap: 5,
            },
          },
          backdrop: { sx: { bgcolor: "transparent" } },
        }}
      >
        <Box component="nav" aria-label="Main">
          {[...NAV, { href: "/contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              sx={{ display: "block", py: 2, fontSize: 24, fontWeight: 500, borderBottom: 1, borderColor: "divider" }}
            >
              {item.label}
            </Link>
          ))}
        </Box>
        <Button href={CTA.href} onClick={() => setOpen(false)} sx={{ alignSelf: "flex-start" }}>
          {CTA.label}
        </Button>
      </Drawer>
    </>
  );
}
