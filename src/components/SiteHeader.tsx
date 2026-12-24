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
      <header className={`${styles.bar} ${scrolled || open ? styles.scrolled : ""}`}>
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

      <div id="site-menu" className={styles.menu} hidden={!open}>
        <nav aria-label="Main">
          {[...NAV, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={CTA.href} className={styles.menuCta}>
          {CTA.label}
        </Link>
      </div>
    </>
  );
}
