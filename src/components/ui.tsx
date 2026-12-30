import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

/* Shared building blocks for every page, built on MUI. */

type Sx = SxProps<Theme>;
const list = (sx?: Sx) => (Array.isArray(sx) ? sx : sx ? [sx] : []);

export const SECTION_Y = "clamp(88px, 11vw, 152px)";

/** A full-width band with the page container inside. `alt` uses the sand background. */
export function Section({
  children,
  id,
  alt = false,
  tight = false,
  sx,
}: {
  children: ReactNode;
  id?: string;
  alt?: boolean;
  tight?: boolean;
  sx?: Sx;
}) {
  return (
    <Box
      component="section"
      id={id}
      sx={[
        {
          py: tight ? "clamp(64px, 8vw, 104px)" : SECTION_Y,
          bgcolor: alt ? "ezra.sand" : "background.default",
        },
        ...list(sx),
      ]}
    >
      <Container>{children}</Container>
    </Box>
  );
}

/** Small uppercase label above a heading. */
export function Kicker({ children, sx }: { children: ReactNode; sx?: Sx }) {
  return (
    <Typography variant="overline" component="p" sx={[{ color: "text.secondary" }, ...list(sx)]}>
      {children}
    </Typography>
  );
}

export function Title({
  children,
  component = "h2",
  sx,
}: {
  children: ReactNode;
  component?: "h1" | "h2" | "h3";
  sx?: Sx;
}) {
  return (
    <Typography variant="h2" component={component} sx={[{ mt: "18px", maxWidth: "16em" }, ...list(sx)]}>
      {children}
    </Typography>
  );
}

export function Lede({ children, sx }: { children: ReactNode; sx?: Sx }) {
  return (
    <Typography sx={[{ maxWidth: "34em", fontSize: 17, color: "text.secondary" }, ...list(sx)]}>
      {children}
    </Typography>
  );
}

/**
 * Label + heading, with an optional lede beside it (default) or under it (stack).
 * Beside: the lede's first line sits on the heading's first baseline, so the two read as one row.
 */
export function Head({
  label,
  title,
  lede,
  stack = false,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  stack?: boolean;
}) {
  if (stack || !lede) {
    return (
      <Reveal sx={{ mb: stack ? "clamp(40px, 5vw, 56px)" : "clamp(48px, 6vw, 80px)" }}>
        <Kicker>{label}</Kicker>
        <Title>{title}</Title>
        {lede && <Lede sx={{ mt: "20px" }}>{lede}</Lede>}
      </Reveal>
    );
  }
  return (
    <Reveal
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.3fr) minmax(0, 1fr)" },
        columnGap: "clamp(40px, 6vw, 96px)",
        alignItems: "baseline",
        mb: "clamp(48px, 6vw, 80px)",
      }}
    >
      <Kicker sx={{ gridColumn: { md: "1 / -1" } }}>{label}</Kicker>
      <Title>{title}</Title>
      <Lede sx={{ mt: { xs: "20px", md: 0 } }}>{lede}</Lede>
    </Reveal>
  );
}

/** Two columns: a narrower left (usually a sticky heading) and a wider right. */
export function Split({ children, sx }: { children: ReactNode; sx?: Sx }) {
  return (
    <Box
      sx={[
        {
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 0.9fr) minmax(0, 1.3fr)" },
          gap: "40px clamp(40px, 6vw, 112px)",
          alignItems: "start",
        },
        ...list(sx),
      ]}
    >
      {children}
    </Box>
  );
}

export function Sticky({ children }: { children: ReactNode }) {
  return <Box sx={{ position: { md: "sticky" }, top: { md: "calc(var(--header) + 40px)" } }}>{children}</Box>;
}

/** Numbered rows: number, title, description. `narrow` puts the text under the title. */
export function Rows({
  items,
  narrow = false,
}: {
  items: { title: ReactNode; body: ReactNode; key: string }[];
  narrow?: boolean;
}) {
  return (
    <Box component="ol" sx={{ borderTop: 1, borderColor: "text.primary" }}>
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.key}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "40px minmax(0, 1fr)",
              md: narrow ? "56px minmax(0, 1fr)" : "56px minmax(0, 1fr) minmax(0, 1.25fr)",
            },
            gap: "8px 40px",
            py: "28px",
            borderBottom: 1,
            borderColor: "ezra.rule",
          }}
        >
          <Typography
            component="span"
            sx={{ pt: "6px", fontSize: 12, fontWeight: 500, letterSpacing: "0.14em", color: "text.primary" }}
          >
            {String(i + 1).padStart(2, "0")}
          </Typography>
          <Typography variant="h3">{item.title}</Typography>
          <Typography
            sx={{
              gridColumn: { xs: 2, md: narrow ? 2 : "auto" },
              maxWidth: "34em",
              color: "text.secondary",
            }}
          >
            {item.body}
          </Typography>
        </Reveal>
      ))}
    </Box>
  );
}

/** A plain list with short rules for markers. */
export function Bullets({ items, sx }: { items: ReactNode[]; sx?: Sx }) {
  return (
    <Box component="ul" sx={[{ display: "grid", gap: "12px" }, ...list(sx)]}>
      {items.map((item, i) => (
        <Typography
          component="li"
          key={i}
          sx={{
            position: "relative",
            pl: "22px",
            lineHeight: 1.55,
            color: "text.secondary",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: "0.78em",
              width: 10,
              height: "1px",
              bgcolor: "text.secondary",
            },
          }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}

/**
 * Columns that each start with a dark rule. Items share the parent's rows
 * (CSS subgrid), so titles and texts line up across columns even when a title wraps.
 */
export function RuleGrid({
  children,
  columns,
  component = "ul",
  sx,
}: {
  children: ReactNode;
  columns: { xs?: number; sm?: number; md?: number; lg?: number };
  component?: "ul" | "ol";
  sx?: Sx;
}) {
  const cols = Object.fromEntries(
    Object.entries(columns).map(([bp, n]) => [bp, `repeat(${n}, minmax(0, 1fr))`]),
  );
  return (
    <Box
      component={component}
      sx={[{ display: "grid", gridTemplateColumns: cols, gap: "48px clamp(32px, 3vw, 40px)" }, ...list(sx)]}
    >
      {children}
    </Box>
  );
}

export function RuleItem({ children, rows, sx }: { children: ReactNode; rows: number; sx?: Sx }) {
  return (
    <Reveal
      as="li"
      sx={[
        {
          display: "grid",
          gridRow: `span ${rows}`,
          gridTemplateRows: "subgrid",
          rowGap: 0,
          alignContent: "start",
          pt: "20px",
          borderTop: 1,
          borderColor: "text.primary",
        },
        ...list(sx),
      ]}
    >
      {children}
    </Reveal>
  );
}

/** Larger serif paragraph. */
export function Big({ children, sx }: { children: ReactNode; sx?: Sx }) {
  return (
    <Typography
      sx={[{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "clamp(22px, 2vw, 28px)", lineHeight: 1.4 }, ...list(sx)]}
    >
      {children}
    </Typography>
  );
}

/** Underlined green text link. */
export function TextLink({ href, children, sx }: { href: string; children: ReactNode; sx?: Sx }) {
  return (
    <Link
      href={href}
      sx={[
        {
          display: "inline-block",
          mt: "36px",
          pb: "3px",
          fontSize: 15,
          fontWeight: 500,
          color: "primary.main",
          borderBottom: 1,
          borderColor: "currentColor",
        },
        ...list(sx),
      ]}
    >
      {children}
    </Link>
  );
}

/**
 * Copy added after client feedback, marked in sand so it can be reviewed.
 * Once approved, return `children` alone here to clear every highlight.
 */
export function Added({ children }: { children: ReactNode }) {
  return (
    <Box
      component="span"
      sx={{ px: "4px", py: "1px", color: "#1a1a17", bgcolor: "#e2d2ac", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}
    >
      {children}
    </Box>
  );
}

/** A piece of copy in a data list: plain, or `{ added }` when it came from client feedback. */
export type Copy = string | { added: string };
export const copyText = (c: Copy) => (typeof c === "string" ? c : c.added);
export const showCopy = (c: Copy) => (typeof c === "string" ? c : <Added>{c.added}</Added>);

/** Details still to be supplied by EZRA, shown so they are easy to spot. */
export function Placeholder({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return (
    <Box
      component="span"
      sx={{
        display: block ? "inline-block" : "inline",
        px: block ? "12px" : "6px",
        py: block ? "8px" : "1px",
        fontSize: block ? 14 : "0.88em",
        color: "#4d4b45",
        bgcolor: "#fbf6e4",
        border: "1px dashed",
        borderColor: "ezra.rule",
        whiteSpace: block ? "normal" : "nowrap",
      }}
    >
      {children}
    </Box>
  );
}

/**
 * A dark band: deep green (default) or the homepage's charcoal, with ivory text and
 * the palette variables switched for the subtree.
 */
export function Band({
  children,
  id,
  tone = "green",
  sx,
}: {
  children: ReactNode;
  id?: string;
  tone?: "green" | "charcoal";
  sx?: Sx;
}) {
  return (
    <Box
      component="section"
      id={id}
      sx={[
        {
          py: SECTION_Y,
          bgcolor: tone === "green" ? "primary.main" : "ezra.charcoal",
          color: "ezra.ivory",
          "--mui-palette-text-primary": "#f5f1e8",
          "--mui-palette-text-secondary": "rgba(245, 241, 232, 0.74)",
          "--mui-palette-ezra-muted": "rgba(245, 241, 232, 0.55)",
          "--mui-palette-ezra-rule": "rgba(245, 241, 232, 0.24)",
        },
        ...list(sx),
      ]}
    >
      <Container>{children}</Container>
    </Box>
  );
}

/**
 * The list beside a green hero: a serif name, a dotted leader, a note on the right.
 * With `href` each line jumps to its section.
 */
export function HeroIndex({
  items,
  label,
  numerals = false,
}: {
  items: { name: string; note: string; href?: string }[];
  label: string;
  /** Notes are chapter numerals, set in the serif like the Services contents. */
  numerals?: boolean;
}) {
  const line = {
    display: "flex",
    alignItems: "baseline",
    gap: 1.5,
    py: "16px",
    color: "ezra.ivory",
    "& .leader": { transition: "opacity 250ms" },
    "&:hover .leader": { opacity: 1 },
  } as const;
  return (
    <Box component="nav" aria-label={label} sx={{ borderTop: "1px solid rgba(245, 241, 232, 0.4)" }}>
      <Box component="ul">
        {items.map((it) => {
          const inner = (
            <>
              <Box
                component="span"
                sx={{ fontFamily: "var(--font-serif), Georgia, serif", fontSize: "clamp(18px, 1.5vw, 21px)", lineHeight: 1.3 }}
              >
                {it.name}
              </Box>
              <Box
                className="leader"
                aria-hidden="true"
                sx={{ flex: 1, minWidth: 24, borderBottom: "1px dotted rgba(245, 241, 232, 0.5)", opacity: 0.6, transform: "translateY(-5px)" }}
              />
              <Box
                component="span"
                sx={
                  numerals
                    ? { flex: "none", minWidth: 28, textAlign: "right", fontFamily: "var(--font-serif), Georgia, serif", fontSize: "clamp(18px, 1.5vw, 21px)", color: "rgba(245, 241, 232, 0.9)" }
                    : { flex: "none", fontSize: 14, color: "rgba(245, 241, 232, 0.74)" }
                }
              >
                {it.note}
              </Box>
            </>
          );
          return (
            <Box component="li" key={it.name} sx={{ borderBottom: "1px solid rgba(245, 241, 232, 0.16)" }}>
              {it.href ? (
                <Link href={it.href} sx={line}>
                  {inner}
                </Link>
              ) : (
                <Box sx={line}>{inner}</Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

/** Ruled entries with a serif mark (numeral or number) hanging to the left of each title. */
export function MarkedList({ items, marks }: { items: { title: string; body: string }[]; marks: string[] }) {
  return (
    <Box component="ol" sx={{ borderTop: 1, borderColor: "text.primary" }}>
      {items.map((it, i) => (
        <Reveal
          as="li"
          key={it.title}
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "48px minmax(0, 1fr)", md: "72px minmax(0, 1fr)" },
            gap: "10px 0",
            py: { xs: "28px", md: "36px" },
            borderBottom: 1,
            borderColor: "ezra.rule",
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{ gridRow: "span 2", fontFamily: "var(--font-serif), Georgia, serif", fontSize: { xs: 28, md: 36 }, lineHeight: 1, color: "text.primary" }}
          >
            {marks[i]}
          </Box>
          <Typography variant="h3" sx={{ fontSize: { xs: 21, md: 24 } }}>
            {it.title}
          </Typography>
          <Typography sx={{ maxWidth: "34em", color: "text.secondary" }}>{it.body}</Typography>
        </Reveal>
      ))}
    </Box>
  );
}
