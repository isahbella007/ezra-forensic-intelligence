/* Emails a completed contact form to EZRA through Brevo.
   The visitor is the reply-to, so "Reply" in the inbox answers them directly. */

const FIELDS = [
  ["name", "Full name"],
  ["email", "Email"],
  ["organization", "Organization or firm"],
  ["role", "You are contacting us as"],
  ["countries", "Countries involved"],
  ["language", "Preferred language"],
  ["want", "What would you like?"],
  ["urgency", "How soon do you need help?"],
  ["attorney", "Is an attorney already involved?"],
  ["deadline", "Any deadline we should know about?"],
  ["message", "What is happening?"],
] as const;

const REQUIRED = ["name", "email", "role", "message"];
const MAX_LENGTH = 10_000;

const fail = (status: number) => Response.json({ ok: false }, { status });

export async function POST(request: Request) {
  const data = await request.formData().catch(() => null);
  if (!data) return fail(400);

  // Hidden field that people never see. Bots fill it in; drop those quietly.
  if (data.get("website")) return Response.json({ ok: true });

  const read = (key: string) => {
    const v = data.get(key);
    return typeof v === "string" ? v.trim() : "";
  };

  const name = read("name").replace(/\s+/g, " ");
  const email = read("email");
  if (
    REQUIRED.some((key) => !read(key)) ||
    FIELDS.some(([key]) => read(key).length > MAX_LENGTH) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return fail(400);
  }

  const { BREVO_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!BREVO_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form: set BREVO_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.");
    return fail(500);
  }

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: "EZRA website", email: CONTACT_FROM_EMAIL },
        to: [{ email: CONTACT_TO_EMAIL }],
        replyTo: { name: name.slice(0, 70), email },
        subject: `New website request from ${name.slice(0, 100)}`,
        textContent: FIELDS.map(([key, label]) => `${label}\n${read(key) || "-"}`).join("\n\n"),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.error("Contact form: Brevo refused the email.", res.status, await res.text());
      return fail(502);
    }
  } catch (error) {
    console.error("Contact form: could not reach Brevo.", error);
    return fail(502);
  }

  return Response.json({ ok: true });
}
