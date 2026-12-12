import type { Metadata } from "next";
import { Archivo, Caveat, IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

// New direction: condensed display type + a marker hand for annotations
const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
});

// Still used by the inner pages until they move to the new direction
const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const sans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "EZRA Forensic Intelligence",
    template: "%s · EZRA Forensic Intelligence",
  },
  description:
    "Forensic accounting and AI-assisted analysis to investigate fraud, misuse of funds and financial misconduct. Washington, DC and worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${hand.variable} ${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
