import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

type Props = {
  label: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
};

const rise = (delay: number) => ({ animation: `rise 1s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}s both` });

/** The opening of an inner page: label, heading, a short lede. */
export default function PageHero({ label, title, lede, children }: Props) {
  return (
    <Box component="section" sx={{ borderBottom: 1, borderColor: "ezra.rule" }}>
      <Container
        sx={{
          pt: "calc(var(--header) + clamp(64px, 9vw, 120px))",
          pb: "clamp(64px, 8vw, 104px)",
        }}
      >
        <Typography variant="overline" component="p" sx={{ color: "text.secondary", ...rise(0) }}>
          {label}
        </Typography>
        <Typography variant="h1" sx={{ mt: "24px", maxWidth: "14em", ...rise(0.05) }}>
          {title}
        </Typography>
        {lede && (
          <Typography variant="subtitle1" sx={{ mt: "32px", maxWidth: "34em", color: "text.secondary", ...rise(0.15) }}>
            {lede}
          </Typography>
        )}
        {children && <Box sx={{ mt: "48px", ...rise(0.25) }}>{children}</Box>}
      </Container>
    </Box>
  );
}
