import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { OFFICE, PENDING } from "@/lib/site";
import FooterDisclaimer from "./FooterDisclaimer";
import { Placeholder } from "./ui";

/* Wording from the content document. Email and phone are not in the PDF
   footer; they are the contact page's placeholders, shown here at Isabella's request. */

const lineSx = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "baseline",
  fontSize: 14,
  fontStyle: "normal",
  "& > span + span::before": {
    content: '"·"',
    mx: "10px",
    color: "rgba(245, 241, 232, 0.66)",
  },
  "@media (max-width: 600px)": {
    display: "grid",
    "& > span + span::before": { content: "none" },
  },
} as const;

export default function SiteFooter() {
  return (
    <Box component="footer" sx={{ bgcolor: "primary.dark", color: "ezra.ivory" }}>
      <Container sx={{ pt: "48px", pb: "36px" }}>
        <Typography sx={{ fontSize: 17, fontWeight: 600, letterSpacing: "0.12em" }}>EZRA</Typography>

        <Box component="address" sx={{ ...lineSx, mt: "12px" }}>
          <span>{OFFICE.name}</span>
          {OFFICE.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </Box>

        <Box sx={{ ...lineSx, mt: "6px" }}>
          <span>
            <Placeholder>{PENDING.email}</Placeholder>
          </span>
          <span>
            <Placeholder>{PENDING.phone}</Placeholder>
          </span>
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: "6px",
            mt: "32px",
            pt: "20px",
            borderTop: "1px solid rgba(245, 241, 232, 0.16)",
            fontSize: 12.5,
            lineHeight: 1.6,
            color: "rgba(245, 241, 232, 0.66)",
            "& p": { maxWidth: "62em" },
          }}
        >
          <p>
            Licensed private detective business, District of Columbia. License no.{" "}
            <Placeholder>{PENDING.license}</Placeholder>
          </p>
          <FooterDisclaimer />
        </Box>
      </Container>
    </Box>
  );
}
