import Link from "next/link";
import Lamp from "@/components/Lamp";
import { Circled, Note, markAt } from "@/components/Pen";
import DeskLight from "./DeskLight";
import { CTA } from "@/lib/site";
import styles from "./Hero.module.css";

type Note = { on: "memo" | "amount"; text: string };
type Row = [date: string, payee: string, memo: string, amount: string, note?: Note];

// Illustrative ledger with fictional names, marked up the way an examiner would.
const LEDGER: Row[] = [
  ["03/01", "Clearwater Telecom", "Lines, March", "1,284.10"],
  ["03/02", "Halden Consulting", "Advisory retainer", "8,950.00"],
  ["03/07", "Northgate Supply LLC", "Materials, lot 7", "49,400.00", { on: "amount", text: "just under $50k" }],
  ["03/09", "Lyle & Burke LLP", "Legal fees", "14,200.00"],
  ["03/12", "Paychex", "Payroll run 05", "212,640.18"],
  ["03/18", "Northgate Supply LLC", "Remit to 14 Pell St, Apt 3", "49,150.00", { on: "memo", text: "employee's home!" }],
  ["03/21", "Verity Insurance", "Premium, Q2", "18,000.00"],
  ["03/26", "Meridian Freight", "Freight, Q1", "12,600.00"],
  ["03/31", "Northgate Supply LLC", "Materials, lot 7", "49,400.00", { on: "memo", text: "lot 7 billed twice?" }],
  ["04/01", "Clearwater Telecom", "Lines, April", "1,284.10"],
];

const CREDENTIALS = ["MS Forensic Accounting", "Certified Fraud Examiner", "CDFM", "PMP"];

function Ledger() {
  let n = 0;
  return (
    <div className={styles.ledger}>
      <div className={`${styles.row} ${styles.headRow}`}>
        <span>Date</span>
        <span>Payee</span>
        <span>Memo</span>
        <span className={styles.num}>Amount</span>
        <span />
      </div>
      {LEDGER.map((row) => {
        const note = row[4];
        const timing = note ? markAt(n++, 0.5, 1.1) : undefined;
        const cell = (key: Note["on"], value: string) =>
          note?.on === key ? <Circled>{value}</Circled> : value;
        return (
          <div key={row[0]} className={styles.row} style={timing}>
            <span>{row[0]}</span>
            <span>{row[1]}</span>
            <span>{cell("memo", row[2])}</span>
            <span className={styles.num}>{cell("amount", row[3])}</span>
            <span>{note && <Note>{note.text}</Note>}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} data-theme="dark">
      <DeskLight target="#hero" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.desk} aria-hidden="true">
        <Ledger />
      </div>
      <Lamp at={{ x: 0.74, y: 0.34 }} size={{ x: 0.38, y: 0.52 }} />
      <div className={styles.beam} aria-hidden="true" />
      <div className={styles.shade} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.tagline}>
          <span className={styles.live} aria-hidden="true" />
          Financial crime investigations · Washington, DC and worldwide
        </p>

        <h1 className={styles.title}>
          <span className={styles.line}>
            <span>Financial crime,</span>
          </span>
          <span className={styles.line}>
            <span>
              traced to its source<b>.</b>
            </span>
          </span>
        </h1>

        <div className={styles.bottom}>
          <p className={styles.lede}>
            EZRA pairs forensic accounting with AI-assisted analysis to investigate fraud, misuse
            of funds and financial misconduct, for attorneys, government contractors and
            corporate leadership.
          </p>
          <div className={styles.actions}>
            <Link href={CTA.href} className={styles.primary}>
              {CTA.label}
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="#services" className={styles.secondary}>
              What we investigate
            </Link>
          </div>
        </div>

        <div className={styles.foot}>
          <ul className={styles.creds} aria-label="Credentials of our principal">
            {CREDENTIALS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className={styles.hint} aria-hidden="true">
            <span className={styles.hintDot} />
            There&rsquo;s something on the desk
          </p>
        </div>
      </div>
    </section>
  );
}
