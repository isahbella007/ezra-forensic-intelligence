import type { Metadata } from "next";
import Brief from "@/components/Brief";
import { Head, Rows, Section, kit } from "@/components/kit";
import Marked from "@/components/Marked";
import { InternationalExhibit } from "@/components/Exhibits";
import PageHero from "@/components/PageHero";
import Redacted from "@/components/Redacted";
import Reveal from "@/components/Reveal";
import RouteMap from "@/components/RouteMap";
import styles from "./international.module.css";

export const metadata: Metadata = {
  title: "International",
  description:
    "Cross-border financial investigations between the United States, West Africa and Europe, in English and French.",
};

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
        exhibit={<InternationalExhibit />}
        eyebrow="International matters · English and French"
        title="When the money crosses a border, so does the investigation."
        lede="We support attorneys, companies and development organizations on matters that run between the United States, West Africa and Europe."
      />

      <Section theme="dark" tight className={styles.mapSection}>
        <RouteMap />
      </Section>

      <Section theme="light">
        <Head
          eyebrow="What we handle"
          title="Cross-border work that needs one team to see the whole file."
        />
        <Rows items={MATTERS.map((m) => ({ key: m.title, title: m.title, body: m.body }))} />
      </Section>

      <Section theme="dark">
        <div className={kit.split}>
          <div className={kit.sticky}>
            <Head
              stack
              eyebrow="How we work abroad"
              title={
                <>
                  Local law decides who may do what. We <Marked>plan around it.</Marked>
                </>
              }
            />
          </div>
          <Rows items={PRINCIPLES.map((p) => ({ key: p.title, title: p.title, body: p.body }))} />
        </div>
      </Section>

      <Section theme="light">
        <div className={kit.split}>
          <Head stack eyebrow="Experience on the ground" title="Built on work in Africa and Europe." />
          <Reveal className={styles.ground}>
            <p className={kit.big}>
              Our principal served as <Redacted delay={500}>Regional Deputy Controller</Redacted> at
              the U.S. Agency for International Development mission in{" "}
              <Redacted delay={800}>Accra, Ghana</Redacted>, responsible for financial management
              across a <Redacted delay={1100}>six-country regional portfolio</Redacted>, and has
              worked with partners, host-government counterparts and auditors across the region.
            </p>
            <p className={styles.handNote}>
              That experience shapes how we read foreign records, and how we ask for them.
            </p>
          </Reveal>
        </div>
      </Section>

      <Brief
        title={
          <>
            Working across
            <br />
            borders<b>?</b>
          </>
        }
        placeholder="Which countries are involved, and what has to be established?"
      />
    </>
  );
}
