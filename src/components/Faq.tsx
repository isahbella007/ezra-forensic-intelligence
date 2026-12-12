import styles from "./Faq.module.css";

type Props = {
  items: { q: string; a: string }[];
  /** Questions sharing a name open one at a time. */
  name?: string;
};

/** Questions that open on click. Works without JavaScript. */
export default function Faq({ items, name = "faq" }: Props) {
  return (
    <div className={styles.list}>
      {items.map((f) => (
        <details key={f.q} name={name} className={styles.item}>
          <summary>
            <span>{f.q}</span>
            <span className={styles.plus} aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
