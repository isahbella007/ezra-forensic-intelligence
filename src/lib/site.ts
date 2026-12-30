export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/international", label: "International" },
  { href: "/resources", label: "Client Guide" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export const CTA = {
  label: "Book a free 25-minute consultation",
  href: "/contact#book",
};

/** Values still to be supplied by EZRA. Rendered visibly so they are easy to spot. */
export const PENDING = {
  license: "[LICENSE NUMBER]",
  email: "[EMAIL ADDRESS]",
  phone: "[PHONE NUMBER]",
  scheduling: "[SCHEDULING LINK]",
};

export const OFFICE = {
  name: "EZRA Forensic Intelligence, LLC",
  lines: ["2812 Georgia Avenue NW, #6", "Washington, DC 20001"],
};

export const DISCLAIMER =
  "EZRA Forensic Intelligence, LLC is not a law firm and does not give legal advice. Past results do not guarantee a similar outcome. Information you send through this site does not create a client relationship until we agree to an engagement in writing.";

export const DISCLAIMER_RESOURCES =
  "EZRA Forensic Intelligence, LLC is not a law firm and does not give legal advice. The guidance on this page is general information. Past results do not guarantee a similar outcome. Information you send through this site does not create a client relationship until we agree to an engagement in writing.";

export const pad = (n: number) => String(n).padStart(2, "0");

/** From client feedback, shown in sand for review: `added` marks a whole question, `more` extends an answer. */
export const FAQS: { q: string; a: string; added?: boolean; more?: string }[] = [
  {
    q: "Do I need an attorney before I call?",
    a: "No. If a lawsuit or regulatory action is likely, we recommend involving counsel early and working at their direction.",
  },
  {
    q: "Is what I tell you confidential?",
    a: "We keep it confidential. Legal privilege is a separate question. If privilege matters in your case, have your attorney engage us, because privilege depends on how the engagement is structured.",
  },
  {
    q: "How long does an investigation take?",
    a: "It depends on the records, the number of parties and any deadline. You receive a written timeline before work begins, and we tell you early if it changes.",
  },
  {
    q: "What if I am not sure anything is wrong?",
    a: "That is a common starting point. A limited initial assessment can confirm a concern or put it to rest.",
  },
  {
    q: "Will you contact employees, witnesses or the person I suspect?",
    a: "Only with your approval, and often through your counsel. We agree on who may be approached, and how, in the written scope.",
  },
  {
    q: "Do you give legal advice?",
    a: "No. We are not a law firm. We report what the records show and leave legal decisions to you and your attorney.",
  },
  {
    q: "Can you promise a result?",
    a: "No, and be cautious of anyone who does. We promise a careful method, an honest report and a clear statement of what the evidence can and cannot show.",
  },
  {
    q: "How do you use AI, and what happens to my data?",
    a: "AI tools help us screen large record sets, and a person reviews every result. We agree in writing which systems will hold your data and how AI tools may be used on it.",
    more: "The tools flag unusual payments, match names and accounts across files, and search emails and contracts. A person checks each flag against the source records. We never enter client records into public AI tools.",
  },
  {
    q: "Do you work outside Washington, DC?",
    a: "Yes. We support matters across the United States and abroad, and use local counsel or licensed partners where local law requires them.",
  },
  {
    q: "How do your fees work?",
    a: "Quoted on request.",
    added: true,
  },
  {
    q: "How and when do I pay?",
    a: "Payment terms, including any retainer, are set out in the engagement letter before work begins.",
  },
];
