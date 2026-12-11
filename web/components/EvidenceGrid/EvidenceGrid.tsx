import type { Evidence } from "@/content/schema";
import { EvidenceCard, type EvidenceLabels } from "@/components/EvidenceCard/EvidenceCard";
import styles from "./EvidenceGrid.module.css";

/** Evidence laid out to be read: live pages, video and code full width, smaller artefacts side by side. */
export function EvidenceGrid({ items, labels }: { items: Evidence[]; labels: EvidenceLabels }) {
  return (
    <ul className={styles.grid}>
      {items.map((item) => (
        <li key={item.id} className={item.kind === "screenshot" || item.kind === "video" || item.kind === "code" ? styles.wide : undefined}>
          <EvidenceCard item={item} labels={labels} />
        </li>
      ))}
    </ul>
  );
}
