import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { CTA } from "@/lib/site";

type Props = {
  title: string;
  body: string;
};

/**
 * The closing section of a page: heading on the left; the sentence and the
 * button grouped on the right, under one rule.
 */
export default function Brief({ title, body }: Props) {
  return (
    <Box component="section" sx={{ pt: "clamp(64px, 8vw, 104px)", pb: "clamp(88px, 11vw, 136px)" }}>
      <Container>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.2fr) minmax(0, 1fr)" },
            gap: "32px clamp(40px, 6vw, 96px)",
            alignItems: "start",
            pt: "40px",
            borderTop: 1,
            borderColor: "text.primary",
          }}
        >
          <Typography variant="h2" sx={{ maxWidth: "16em", fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.06 }}>
            {title}
          </Typography>
          <div>
            <Typography sx={{ maxWidth: "30em", color: "text.secondary" }}>{body}</Typography>
            <Button href={CTA.href} sx={{ mt: "32px" }}>
              {CTA.label}
            </Button>
          </div>
        </Box>
      </Container>
    </Box>
  );
}
