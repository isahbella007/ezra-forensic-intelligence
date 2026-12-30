import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { copyText, Kicker, Section, showCopy, type Copy } from "./ui";

export const NUMERALS = ["I", "II", "III", "IV", "V", "VI"];
const serif = "var(--font-serif), Georgia, serif";
const PAPER = "#faf7f0";

/** The sand band that holds a run of spreads. Phones: spreads run edge to edge, one after another. */
export function Spreads({ children }: { children: ReactNode }) {
  return (
    <Section alt sx={{ pt: { xs: 5, md: "clamp(88px, 11vw, 152px)" }, pb: { xs: 0, md: "clamp(88px, 11vw, 152px)" } }}>
      <Box
        sx={{
          display: "grid",
          gap: { xs: 0, md: "clamp(64px, 8vw, 112px)" },
          mx: { xs: "calc(-1 * var(--gutter))", md: 0 },
        }}
      >
        {children}
      </Box>
    </Section>
  );
}

type Props = {
  id?: string;
  numeral: string;
  label?: string;
  title: ReactNode;
  /** A closing line on the green page, under a thin rule. */
  foot?: ReactNode;
  /** The paper page on wide screens. */
  page: ReactNode;
  /** What phones show under the green page (defaults to the paper page). */
  phone?: ReactNode;
};

/** An open book: a green left page with the chapter, a paper right page with its contents. */
export function Spread({ id, numeral, label, title, foot, page, phone }: Props) {
  return (
    <Reveal
      as="article"
      id={id}
      sx={{
        scrollMarginTop: "calc(var(--header) + 32px)",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.85fr) minmax(0, 1.15fr)" },
        boxShadow: {
          xs: "none",
          md: "0 40px 80px -40px rgba(26, 26, 23, 0.35), 0 2px 6px rgba(26, 26, 23, 0.06)",
        },
      }}
    >
      {/* Left page */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: { md: 560 },
          p: { xs: "48px var(--gutter) 40px", md: "clamp(32px, 4.5vw, 64px)" },
          gap: { xs: 4, md: 6 },
          bgcolor: "primary.main",
          color: "ezra.ivory",
          // The fold: shade toward the binding
          "&::after": {
            content: '""',
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 40,
            background: "linear-gradient(to left, rgba(0, 0, 0, 0.28), transparent)",
          },
        }}
      >
        <div>
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: "block",
              fontFamily: serif,
              fontSize: { xs: 64, md: 104 },
              lineHeight: 0.9,
              color: "rgba(245, 241, 232, 0.85)",
            }}
          >
            {numeral}
          </Box>
          {label && (
            <Kicker sx={{ mt: { xs: 3, md: 5 }, color: "rgba(245, 241, 232, 0.74)" }}>{label}</Kicker>
          )}
          <Typography
            variant="h2"
            sx={{ mt: label ? "18px" : { xs: 3, md: 5 }, maxWidth: "11em", color: "ezra.ivory" }}
          >
            {title}
          </Typography>
        </div>
        {foot && (
          <Typography
            sx={{
              maxWidth: "22em",
              pt: 3,
              borderTop: "1px solid rgba(245, 241, 232, 0.24)",
              fontFamily: serif,
              fontSize: "clamp(20px, 1.8vw, 24px)",
              lineHeight: 1.4,
              color: "rgba(245, 241, 232, 0.85)",
            }}
          >
            {foot}
          </Typography>
        )}
      </Box>

      {/* Phones */}
      {phone && <Box sx={{ display: { md: "none" }, bgcolor: PAPER }}>{phone}</Box>}

      {/* Right page */}
      <Box
        sx={{
          display: phone ? { xs: "none", md: "grid" } : "grid",
          alignContent: "center",
          p: { xs: "40px var(--gutter) 48px", md: "clamp(32px, 4.5vw, 64px)" },
          bgcolor: PAPER,
          backgroundImage: {
            md: "linear-gradient(to right, rgba(26, 26, 23, 0.10), transparent 48px)",
          },
        }}
      >
        {page}
      </Box>
    </Reveal>
  );
}

/** Paper page: two ruled lists side by side, each under a green label. */
export function PageLists({ columns }: { columns: { label: Copy; items: Copy[] }[] }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px clamp(28px, 3.5vw, 48px)" }}>
      {columns.map((col) => (
        <div key={copyText(col.label)}>
          <Kicker sx={{ pb: "12px", borderBottom: 1, borderColor: "primary.main", color: "primary.main" }}>
            {showCopy(col.label)}
          </Kicker>
          <Box component="ul">
            {col.items.map((item) => (
              <Typography
                component="li"
                key={copyText(item)}
                sx={{ py: "13px", borderBottom: 1, borderColor: "divider", lineHeight: 1.5 }}
              >
                {showCopy(item)}
              </Typography>
            ))}
          </Box>
        </div>
      ))}
    </Box>
  );
}
