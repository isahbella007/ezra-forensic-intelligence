"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select from "@mui/material/Select";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { useId, useState, type FormEvent } from "react";

/* Field labels come from the content PDF. The PDF does not list the choices
   inside the drop-downs, so those are the only words written here. */

const ROLES = [
  "An attorney or law firm",
  "A government contractor",
  "A company or audit committee",
  "A nonprofit or grant-maker",
  "An individual or family",
  "Other",
];

const WANTS = [
  { value: "call", label: "A free 25-minute consultation call" },
  { value: "scope", label: "A written scope and estimate" },
  { value: "unsure", label: "Not sure yet" },
];

const URGENCY = ["As soon as possible", "Within a few weeks", "Within a few months", "No fixed timing"];
const ATTORNEY = ["Yes", "No", "Not yet, but likely"];

const pair = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
  gap: 3,
} as const;

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  multiline = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  multiline?: boolean;
}) {
  const id = useId();
  return (
    <FormControl required={required} fullWidth>
      <FormLabel htmlFor={id}>{label}</FormLabel>
      <OutlinedInput
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        multiline={multiline}
        minRows={multiline ? 6 : undefined}
      />
    </FormControl>
  );
}

function Choice({
  label,
  name,
  options,
  defaultValue = "",
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
  defaultValue?: string;
  required?: boolean;
}) {
  const id = useId();
  return (
    <FormControl required={required} fullWidth>
      <FormLabel id={id}>{label}</FormLabel>
      <Select
        name={name}
        defaultValue={defaultValue}
        displayEmpty
        required={required}
        labelId={id}
        input={<OutlinedInput />}
        renderValue={(v) => (v ? String(v) : <Box component="span" sx={{ color: "ezra.muted" }}>Choose one</Box>)}
      >
        {options.map((o) => (
          <MenuItem key={o} value={o}>
            {o}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default function ContactForm() {
  const [sent, setSent] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [want, setWant] = useState("call");
  const wantId = useId();

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    data.set("want", WANTS.find((w) => w.value === want)?.label ?? want);

    setSending(true);
    setFailed(false);
    const ok = await fetch("/api/contact", { method: "POST", body: data }).then(
      (res) => res.ok,
      () => false,
    );
    setSending(false);
    if (!ok) {
      setFailed(true);
      return;
    }
    setSent(String(data.get("name") || "").split(" ")[0] || "there");
  };

  if (sent) {
    return (
      <Box role="status" sx={{ pt: "28px", borderTop: 1, borderColor: "text.primary", animation: "fade 500ms both" }}>
        <Typography variant="h2" component="h3" sx={{ fontSize: 30, mb: "12px" }}>
          Thank you, {sent}.
        </Typography>
        <Typography sx={{ color: "text.secondary" }}>We reply within one business day to set a call.</Typography>
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ display: "grid", gap: 3 }}>
      <Box sx={pair}>
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
      </Box>

      <Box sx={pair}>
        <Field label="Organization or firm" name="organization" autoComplete="organization" />
        <Choice label="You are contacting us as" name="role" options={ROLES} required />
      </Box>

      <Box sx={pair}>
        <Field label="Countries involved" name="countries" />
        <Choice label="Preferred language" name="language" options={["English", "French"]} defaultValue="English" />
      </Box>

      <FormControl>
        <FormLabel id={wantId}>What would you like?</FormLabel>
        <ToggleButtonGroup
          exclusive
          value={want}
          onChange={(_, v: string | null) => v && setWant(v)}
          aria-labelledby={wantId}
          sx={{
            flexWrap: "wrap",
            gap: "10px",
            "& .MuiToggleButtonGroup-grouped": {
              m: 0,
              border: 1,
              borderColor: "ezra.rule",
              borderRadius: 0,
              "&:not(:first-of-type)": { ml: 0, borderLeft: 1, borderLeftColor: "ezra.rule" },
            },
          }}
        >
          {WANTS.map((w) => (
            <ToggleButton key={w.value} value={w.value}>
              {w.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </FormControl>

      <Box sx={pair}>
        <Choice label="How soon do you need help?" name="urgency" options={URGENCY} />
        <Choice label="Is an attorney already involved?" name="attorney" options={ATTORNEY} />
      </Box>

      <Field label="Any deadline we should know about?" name="deadline" />
      <Field label="What is happening?" name="message" required multiline />

      <Typography
        sx={{
          px: "18px",
          py: "14px",
          fontSize: 14,
          lineHeight: 1.55,
          color: "text.secondary",
          bgcolor: "background.default",
          borderLeft: 2,
          borderColor: "ezra.rule",
        }}
      >
        Please do not attach evidence or privileged material to this form. We will agree on a
        secure way to share records once we speak.
      </Typography>

      {/* Spam trap: hidden from people, filled in by bots. See api/contact/route.ts. */}
      <Box component="input" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" sx={{ display: "none" }} />

      {failed && (
        <Typography role="alert" color="error">
          Your request was not sent. Please try again.
        </Typography>
      )}

      <Button type="submit" disabled={sending} sx={{ justifySelf: "start", py: "15px", px: "26px" }}>
        {sending ? "Sending…" : "Send my request"}
      </Button>
    </Box>
  );
}
