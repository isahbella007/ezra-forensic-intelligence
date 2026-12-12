import Reveal from "./Reveal";
import styles from "./RouteMap.module.css";

const PLACES = [
  { id: "us", x: 150, y: 150, region: "United States", detail: "Washington, DC office" },
  { id: "eu", x: 520, y: 92, region: "Europe", detail: "Remote and on request" },
  { id: "wa", x: 500, y: 262, region: "West Africa", detail: "Ghana and neighbors" },
];

const ROUTES = [
  "M150 150 Q 330 40 520 92",
  "M150 150 Q 320 290 500 262",
  "M520 92 Q 560 180 500 262",
];

/** A stylised (not geographic) map of where EZRA works. Lines draw in on scroll. */
export default function RouteMap() {
  return (
    <Reveal className={styles.wrap}>
      <svg
        className={styles.map}
        viewBox="0 0 680 340"
        role="img"
        aria-label="EZRA works between the United States, Europe and West Africa"
      >
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" className={styles.dot} />
          </pattern>
        </defs>
        <rect width="680" height="340" fill="url(#dots)" />

        {ROUTES.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            className={styles.route}
            style={{ transitionDelay: `${300 + i * 450}ms` }}
          />
        ))}

        {PLACES.map((p, i) => (
          <g key={p.id} className={styles.place} style={{ transitionDelay: `${200 + i * 450}ms` }}>
            <circle cx={p.x} cy={p.y} r="16" className={styles.ring} />
            <rect x={p.x - 5} y={p.y - 5} width="10" height="10" className={styles.pin} />
          </g>
        ))}
      </svg>

      <ul className={styles.legend}>
        {PLACES.map((p, i) => (
          <li key={p.id}>
            <span className={styles.legendNum}>{i + 1}</span>
            <span className={styles.region}>{p.region}</span>
            <span className={styles.detail}>{p.detail}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
