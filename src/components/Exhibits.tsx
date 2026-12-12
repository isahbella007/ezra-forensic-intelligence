import { Circled, Note, markAt } from "./Pen";
import x from "./Exhibits.module.css";

/* Illustrative objects for the inner-page heroes. Every name and figure is fictional. */

type Flagged = { text: string; tag: string };

/** Services: a short run of ledger rows, three of them tagged with what we investigate. */
export function ServicesExhibit() {
  const rows: [string, string, string | Flagged, string][] = [
    ["02/03", "Brightline Vendors", { text: "Invoice 1182, paid twice", tag: "vendor fraud" }, "24,900.00"],
    ["02/06", "Officeline", "Supplies", "412.30"],
    ["02/14", "Payroll · K. Mensah", { text: "Left the company 12/31", tag: "payroll" }, "6,210.00"],
    ["02/18", "City Utilities", "January service", "2,318.42"],
    ["02/22", "Grant 4471 · Travel", { text: "Personal trip, Lisbon", tag: "misuse of funds" }, "3,860.00"],
    ["02/25", "Lyle & Burke LLP", "Legal fees", "9,800.00"],
  ];
  let n = 0;
  return (
    <div className={x.ledger}>
      {rows.map(([date, payee, memo, amount]) => {
        const flag = typeof memo === "object" ? memo : null;
        return (
          <div key={date} className={`${x.row} ${flag ? x.flagged : x.clean}`} style={flag ? markAt(n++) : undefined}>
            <span>{date}</span>
            <span className={x.payee}>{payee}</span>
            <span>{flag ? <Circled>{flag.text}</Circled> : (memo as string)}</span>
            <span className={x.num}>{amount}</span>
            <span>{flag && <Note>{flag.tag}</Note>}</span>
          </div>
        );
      })}
    </div>
  );
}

/** International: a wire record whose route the pen traces through three countries. */
export function InternationalExhibit() {
  const hops = [
    [":52A:", "Ordering bank", "First Capitol Bank, Washington", "US"],
    [":56A:", "Intermediary", "Banque Marais, Paris", "FR"],
    [":57A:", "Account with", "Coastline Bank, Accra", "GH"],
  ];
  return (
    <div className={x.wire}>
      <div className={x.wireHead}>
        <span>Wire transfer · MT103</span>
        <span>Ref. 4Q-77120</span>
      </div>
      <div className={x.field}>
        <span>:32A:</span>
        <span>Date / amount</span>
        <span>14 MAR · USD 48,500.00</span>
      </div>
      <div className={x.field}>
        <span>:50K:</span>
        <span>Ordering customer</span>
        <span>Halden Holdings LLC</span>
      </div>
      <div className={x.route}>
        {hops.map(([code, label, bank, country], i) => (
          <div key={code} className={x.field} style={markAt(i, 1.4, 0.9)}>
            <span>{code}</span>
            <span>{label}</span>
            <span>{bank}</span>
            <span className={x.country}>
              <Circled>{country}</Circled>
            </span>
          </div>
        ))}
        <svg className={x.trace} viewBox="0 0 40 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M20 20 C 31 32, 9 46, 20 60 C 31 74, 9 88, 20 100" pathLength={1} />
        </svg>
        <span className={x.routeNote} style={markAt(3, 1.4, 0.9)}>
          <Note>3 countries, 2 days</Note>
        </span>
      </div>
      <div className={x.field}>
        <span>:59:</span>
        <span>Beneficiary</span>
        <span>Northgate Trading Ltd</span>
      </div>
      <div className={x.field}>
        <span>:70:</span>
        <span>Remittance info</span>
        <span>Consulting services</span>
      </div>
    </div>
  );
}

/** Resources: a filed field guide on a stack of papers, with a red "annotated" tab. */
export function ResourcesExhibit() {
  return (
    <div className={x.stack}>
      <div className={`${x.sheet} ${x.sheet3}`} />
      <div className={`${x.sheet} ${x.sheet2}`} />
      <div className={x.cover}>
        <span className={x.tab}>Annotated</span>
        <p className={x.coverKicker}>EZRA · Field guide</p>
        <p className={x.coverTitle}>Warning signs and first steps</p>
        <div className={x.coverRule} />
        <dl className={x.coverMeta}>
          <div>
            <dt>Ref.</dt>
            <dd>R-01</dd>
          </div>
          <div>
            <dt>Sections</dt>
            <dd>4</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>Clients &amp; counsel</dd>
          </div>
        </dl>
        <span className={x.coverNote} style={markAt(0, 1.6)}>
          <Note>start with the first 48 hours</Note>
        </span>
      </div>
    </div>
  );
}

/** FAQ: almost nothing. A question mark in the margin and a short note. */
export function FaqExhibit() {
  return (
    <div className={x.question}>
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <path d="M24 46 C 22 14, 96 6, 98 44 C 100 74, 60 76, 60 108 L 60 118" pathLength={1} />
        <path className={x.dotMark} d="M58 146 C 62 144, 64 150, 60 151 C 56 152, 55 147, 58 146" pathLength={1} />
      </svg>
      <span className={x.questionNote}>
        <Note>good question.</Note>
      </span>
    </div>
  );
}

/** About: a credential behind a closed (and redacted) case summary. */
export function AboutExhibit() {
  return (
    <div className={x.file}>
      <div className={x.cert}>
        <span className={x.certKicker}>Certificate of credential</span>
        <span className={x.certName}>Certified Fraud Examiner</span>
        <span className={x.seal}>
          <span>CFE</span>
        </span>
      </div>
      <div className={x.summary}>
        <p className={x.summaryHead}>
          <span>Case summary</span>
          <span>Illustrative</span>
        </p>
        <dl className={x.summaryList}>
          <div>
            <dt>Matter</dt>
            <dd>
              <i className={x.bar} style={{ width: "5em" }} /> · vendor billing review
            </dd>
          </div>
          <div>
            <dt>Client</dt>
            <dd>
              <i className={x.bar} style={{ width: "9em" }} />
            </dd>
          </div>
          <div>
            <dt>Period</dt>
            <dd>36 months of payments</dd>
          </div>
          <div>
            <dt>Finding</dt>
            <dd>
              Billed for materials never delivered by <i className={x.bar} style={{ width: "6em" }} />
            </dd>
          </div>
          <div>
            <dt>Report</dt>
            <dd>Delivered to counsel, exhibits attached</dd>
          </div>
        </dl>
        <span className={x.stamp}>Closed</span>
      </div>
    </div>
  );
}
