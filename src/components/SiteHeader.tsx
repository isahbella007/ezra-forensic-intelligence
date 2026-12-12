"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CTA, NAV } from "@/lib/site";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  // "top"/"topLight": transparent at the very top of the page. Otherwise the bar takes the
  // opposite colour of the section underneath it.
  const [mode, setMode] = useState<"top" | "topLight" | "onDark" | "onLight">("top");

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      // Look just below the bar, skipping the bar itself.
      const probe = document
        .elementsFromPoint(window.innerWidth / 2, 90)
        .find((el) => !el.closest("[data-site-header]"));
      const dark = probe?.closest<HTMLElement>("[data-theme]")?.dataset.theme === "dark";
      if (window.scrollY < 24) setMode(dark ? "top" : "topLight");
      else setMode(dark ? "onDark" : "onLight");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Close the menu after navigating.
  if (open && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(pathname);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggle = () => {
    setOpenedAt(pathname);
    setOpen((o) => !o);
  };

  return (
    <>
      <header data-site-header className={`${styles.bar} ${styles[open ? "onLight" : mode]}`}>
        <Link href="/" className={styles.brand} aria-label="EZRA Forensic Intelligence, home">
          EZRA<span>Forensic Intelligence</span>
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href={CTA.href} className={styles.cta}>
          Free consultation
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={toggle}
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div id="site-menu" className={`${styles.menu} ${open ? styles.menuOpen : ""}`} hidden={!open}>
        <nav aria-label="Main">
          {[...NAV, { href: "/contact", label: "Contact" }].map((item, i) => (
            <Link key={item.href} href={item.href} style={{ animationDelay: `${80 + i * 50}ms` }}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={CTA.href} className={styles.menuCta}>
          {CTA.label} →
        </Link>
      </div>
    </>
  );
}
