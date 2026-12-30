"use client";

import { createTheme } from "@mui/material/styles";
import LinkBehavior from "@/components/LinkBehavior";

/*
 * EZRA theme: ivory paper, near-black ink, one deep green accent.
 * Headings use the serif (Newsreader) at a regular weight; everything else is Inter.
 * The fonts are loaded in app/layout.tsx as --font-sans and --font-serif.
 */

const ivory = "#f5f1e8";
const sand = "#ece6da";
const ink = "#1a1a17";
const ink2 = "#4d4b45";
const muted = "#86827a";
const line = "#ddd6c8";
const rule = "#c4bba9";
const green = "#233d30";
const greenDark = "#182c22";
const charcoal = "#1c1f1c";

declare module "@mui/material/styles" {
  interface Palette {
    ezra: EzraColors;
  }
  interface PaletteOptions {
    ezra?: EzraColors;
  }
}

type EzraColors = {
  ivory: string;
  sand: string;
  muted: string;
  line: string;
  rule: string;
  charcoal: string;
};

export const serif = "var(--font-serif), Georgia, serif";
const sans = "var(--font-sans), system-ui, sans-serif";

/** Page side padding, and the content's left edge on wide screens. */
export const GUTTER = "clamp(20px, 5vw, 80px)";
export const MAX = 1200;
export const HEADER = 76;
export const EDGE = `max(${GUTTER}, calc((100% - ${MAX}px) / 2 + ${GUTTER}))`;

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: { main: green, dark: greenDark, contrastText: ivory },
    background: { default: ivory, paper: ivory },
    text: { primary: ink, secondary: ink2 },
    divider: line,
    ezra: { ivory, sand, muted, line, rule, charcoal },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: sans,
    fontSize: 16,
    htmlFontSize: 16,
    body1: { fontSize: 16, lineHeight: 1.65 },
    body2: { fontSize: 15, lineHeight: 1.65 },
    h1: {
      fontFamily: serif,
      fontWeight: 400,
      fontSize: "clamp(44px, 5.4vw, 80px)",
      lineHeight: 1,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontFamily: serif,
      fontWeight: 400,
      fontSize: "clamp(32px, 3.6vw, 50px)",
      lineHeight: 1.08,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontFamily: serif,
      fontWeight: 400,
      fontSize: 22,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
    },
    h4: {
      fontFamily: serif,
      fontWeight: 400,
      fontSize: 24,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
    },
    subtitle1: { fontSize: "clamp(17px, 1.3vw, 19px)", lineHeight: 1.6 },
    overline: {
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: "0.16em",
      lineHeight: 1.5,
      textTransform: "uppercase",
    },
    button: { fontSize: 15, fontWeight: 500, textTransform: "none", letterSpacing: 0 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ":root": { "--gutter": GUTTER, "--header": `${HEADER}px` },
        html: {
          scrollBehavior: "smooth",
          scrollPaddingTop: `${HEADER + 16}px`,
        },
        body: { overflowX: "hidden" },
        a: { color: "inherit", textDecoration: "none" },
        "ul, ol": { margin: 0, padding: 0, listStyle: "none" },
        "h1, h2, h3, h4, p, dl, dd, figure, blockquote": { margin: 0 },
        "::selection": { background: "rgba(35, 61, 48, 0.16)" },
        ":focus-visible": { outline: `2px solid ${green}`, outlineOffset: 3 },
        "@keyframes rise": {
          from: { opacity: 0, transform: "translateY(14px)" },
        },
        "@keyframes fade": { from: { opacity: 0 } },
        "@keyframes nudge": { "50%": { transform: "translateX(6px)" } },
        "@media (prefers-reduced-motion: reduce)": {
          html: { scrollBehavior: "auto" },
          "*, *::before, *::after": {
            animationDuration: "0.001ms !important",
            animationDelay: "0ms !important",
            transitionDuration: "0.001ms !important",
            transitionDelay: "0ms !important",
          },
        },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: false, disableGutters: true },
      styleOverrides: {
        root: { maxWidth: MAX, paddingLeft: GUTTER, paddingRight: GUTTER },
      },
    },
    MuiButtonBase: {
      defaultProps: { LinkComponent: LinkBehavior, disableRipple: true },
    },
    MuiLink: {
      defaultProps: { component: LinkBehavior, underline: "none", color: "inherit" },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, variant: "contained" },
      styleOverrides: {
        root: { borderRadius: 0, padding: "17px 28px", lineHeight: 1.2 },
        outlined: {
          padding: "9px 18px",
          fontSize: 14,
          color: ink,
          borderColor: ink,
          "&:hover": { backgroundColor: ink, color: ivory, borderColor: ink },
        },
      },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
          borderBottom: `1px solid ${rule}`,
          "&::before": { display: "none" },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: { padding: 0, minHeight: 0 },
        content: { margin: "24px 0" },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: { root: { padding: "0 40px 24px 0" } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: ivory,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: rule },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: ink2 },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: green, borderWidth: 1 },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          marginBottom: 8,
          fontSize: 14,
          fontWeight: 500,
          color: ink,
          "&.Mui-focused": { color: ink },
        },
        asterisk: { color: muted },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: "10px 16px",
          fontSize: 14,
          color: ink,
          borderColor: rule,
          "&.Mui-selected, &.Mui-selected:hover": {
            color: ivory,
            backgroundColor: green,
            borderColor: green,
          },
        },
      },
    },
  },
});

export default theme;
