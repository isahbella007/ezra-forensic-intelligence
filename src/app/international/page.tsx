import type { Metadata } from "next";
import Brief from "@/components/Brief";
import { Head, Rows, Section, kit } from "@/components/kit";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import styles from "./international.module.css";

export const metadata: Metadata = {
  title: "International",
  description:
    "Cross-border financial investigations between the United States, West Africa and Europe, in English and French.",
};

const REGIONS = [
  { name: "United States", note: "Office in Washington, DC" },
  { name: "West Africa", note: "Ghana and neighboring countries" },
  { name: "Europe", note: "Remote, and on site on request" },
];

const MATTERS = [
  {
    title: "Tracing funds across jurisdictions",
    body: "Following payments through foreign banks, intermediaries and shell companies, and assembling the records that counsel needs for recovery or disclosure.",
  },
  {
    title: "Anti-corruption support for counsel",
    body: "Financial analysis for lawyers handling concerns under laws such as the U.S. Foreign Corrupt Practices Act and the UK Bribery Act, including payments to agents and third parties.",
  },
  {
    title: "Donor-funded and development programs",
    body: "Reviews of how implementing partners and subrecipients spent program funds, against award terms and U.S. federal cost principles.",
  },
  {
    title: "International due diligence",
    body: "Background research on foreign partners, distributors and owners before a contract, acquisition or investment, with sources cited in the report.",
  },
  {
    title: "Family and estate matters abroad",
    body: "Locating and documenting assets held in more than one country for estate, divorce and inheritance disputes handled by your attorney.",
  },
  {
    title: "Fraud in cross-border payments",
    body: "Business email compromise, invoice redirection and impersonation schemes that move money out of the country within hours.",
  },
];

const PRINCIPLES = [
  {
    title: "Local counsel and licensed partners",
    body: "Some countries restrict who can gather evidence, interview witnesses or access records. Where that applies, we work through local attorneys and licensed investigators and say so in the scope.",
  },
  {
    title: "Data protection from the start",
    body: "Before records cross a border, we confirm with counsel which privacy and data-transfer rules apply and collect only what the question requires.",
  },
  {
    title: "Reports in English or French",
    body: "Our principal works in both languages, so source documents in French are read in the original and reports are delivered in the language your decision-makers use.",
  },
  {
    title: "Remote first, on site when it matters",
    body: "Most analysis runs from Washington across time zones. We travel when a matter calls for a site visit, document inspection or an in-person briefing.",
  },
];

export default function InternationalPage() {
  return (
    <>
      <PageHero
        label="International matters · English and French"
        title="When the money crosses a border, so does the investigation."
        lede="We support attorneys, companies and development organizations on matters that run between the United States, West Africa and Europe."
      />

      <Section tight>
        <ul className={styles.regions}>
          {REGIONS.map((r) => (
            <Reveal as="li" key={r.name}>
              <h2 className={styles.region}>{r.name}</h2>
              <p className={styles.regionNote}>{r.note}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section alt>
        <Head label="What we handle" title="Cross-border work that needs one team to see the whole file." />
        <Rows items={MATTERS.map((m) => ({ key: m.title, title: m.title, body: m.body }))} />
      </Section>

      <Section>
        <div className={kit.split}>
          <div className={kit.sticky}>
            <Head
              stack
              label="How we work abroad"
              title="Local law decides who may do what. We plan around it."
            />
          </div>
          <Rows items={PRINCIPLES.map((p) => ({ key: p.title, title: p.title, body: p.body }))} />
        </div>
      </Section>

      <Section alt>
        <div className={kit.split}>
          <Head stack label="Experience on the ground" title="Built on work in Africa and Europe." />
          <Reveal>
            <p className={kit.big}>
              Our principal served as Regional Deputy Controller at the U.S. Agency for
              International Development mission in Accra, Ghana, responsible for financial
              management across a six-country regional portfolio, and has worked with partners,
              host-government counterparts and auditors across the region.
            </p>
            <p className={styles.after}>
              That experience shapes how we read foreign records, and how we ask for them.
            </p>
          </Reveal>
        </div>
      </Section>

      <Brief
        title="Working across borders?"
        placeholder="Which countries are involved, and what has to be established?"
      />
    </>
  );
}
