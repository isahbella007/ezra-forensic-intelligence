import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

// One quiet typeface for everything.
const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Editorial serif for headlines (direction B, homepage trial).
const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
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
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
