import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

type Props = {
  label: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
  /** Content for a right-hand column (wide screens), e.g. a contents list. */
  aside?: ReactNode;
  /** "green" sets the hero on the deep green with ivory text. */
  tone?: "plain" | "green";
  /** No aside: put the lede in a right-hand column, its first line level with the title's. */
  ledeBeside?: boolean;
};

const rise = (delay: number) => ({ animation: `rise 1s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}s both` });

/** The opening of an inner page: label, heading, a short lede. */
export default function PageHero({ label, title, lede, children, aside, tone = "plain", ledeBeside = false }: Props) {
  const green = tone === "green";
  const beside = ledeBeside && !aside && !!lede;
  return (
    <Box
      component="section"
      sx={
        green
          ? {
              bgcolor: "primary.main",
              color: "ezra.ivory",
              // Text inside follows the dark band
              "--mui-palette-text-primary": "#f5f1e8",
              "--mui-palette-text-secondary": "rgba(245, 241, 232, 0.74)",
              "--mui-palette-ezra-muted": "rgba(245, 241, 232, 0.55)",
              "--mui-palette-ezra-rule": "rgba(245, 241, 232, 0.24)",
            }
          : { borderBottom: 1, borderColor: "ezra.rule" }
      }
    >
      {beside ? (
        <Container
          sx={{
            pt: "calc(var(--header) + clamp(64px, 9vw, 120px))",
            pb: "clamp(64px, 8vw, 104px)",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.3fr) minmax(0, 1fr)" },
            columnGap: "clamp(40px, 6vw, 96px)",
            alignItems: "baseline",
          }}
        >
          <Typography variant="overline" component="p" sx={{ gridColumn: { md: "1 / -1" }, color: "text.secondary", ...rise(0) }}>
            {label}
          </Typography>
          <Typography variant="h1" sx={{ mt: "24px", maxWidth: "14em", color: "text.primary", ...rise(0.05) }}>
            {title}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: { xs: "32px", md: 0 }, maxWidth: "30em", color: "text.secondary", ...rise(0.15) }}>
            {lede}
          </Typography>
        </Container>
      ) : (
        <Container
          sx={{
            pt: "calc(var(--header) + clamp(64px, 9vw, 120px))",
            pb: "clamp(64px, 8vw, 104px)",
            display: "grid",
            gridTemplateColumns: aside ? { xs: "1fr", md: "minmax(0, 1.1fr) minmax(0, 1fr)" } : "1fr",
            gap: "56px clamp(40px, 6vw, 112px)",
            alignItems: "end",
          }}
        >
          <div>
            <Typography variant="overline" component="p" sx={{ color: "text.secondary", ...rise(0) }}>
              {label}
            </Typography>
            <Typography
              variant="h1"
              sx={{ mt: "24px", maxWidth: "14em", color: "text.primary", ...(aside && { fontSize: "clamp(44px, 4.6vw, 72px)" }), ...rise(0.05) }}
            >
              {title}
            </Typography>
            {lede && (
              <Typography variant="subtitle1" sx={{ mt: "32px", maxWidth: "34em", color: "text.secondary", ...rise(0.15) }}>
                {lede}
              </Typography>
            )}
            {children && <Box sx={{ mt: "48px", ...rise(0.25) }}>{children}</Box>}
          </div>
          {aside && <Box sx={rise(0.3)}>{aside}</Box>}
        </Container>
      )}
    </Box>
  );
}
