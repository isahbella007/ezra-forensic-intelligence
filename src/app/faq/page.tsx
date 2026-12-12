import type { Metadata } from "next";
import Brief from "@/components/Brief";
import Faq from "@/components/Faq";
import { Bullets, Section, kit } from "@/components/kit";
import { FaqExhibit } from "@/components/Exhibits";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { FAQS } from "@/lib/site";
import styles from "./faq.module.css";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about confidentiality, timelines, attorneys, AI and how an engagement with EZRA Forensic Intelligence works.",
};

const READY = [
  "A short timeline of what happened and when you noticed it",
  "The names of the people, companies and accounts involved",
  "The kinds of records that exist, and where they are kept",
  "Any deadline, such as a filing date, hearing or audit",
  "The name of your attorney, if you have one",
  "Who already knows about the concern",
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        exhibit={<FaqExhibit />}
        plain
        eyebrow="Frequently asked questions"
        title="Straight answers before you call."
        lede="Every matter is different. These are the questions we hear most often, answered plainly."
      />

      <Section theme="light">
        <div className={styles.layout}>
          <div>
            <p className={kit.eyebrow}>Questions and answers</p>
            <div className={styles.list}>
              <Faq items={FAQS} />
            </div>
          </div>

          <aside className={kit.sticky}>
            <Reveal className={styles.ready}>
              <p className={styles.readyHand}>Before the first call…</p>
              <h2 className={styles.readyTitle}>Helpful to have, though not required.</h2>
              <Bullets items={READY} className={styles.readyList} />
              <p className={styles.readyNote}>
                Your first call is free, confidential, held in English and takes 25 minutes.
              </p>
            </Reveal>
          </aside>
        </div>
      </Section>

      <Brief
        title={
          <>
            Ready to talk
            <br />
            it through<b>?</b>
          </>
        }
      />
    </>
  );
}
