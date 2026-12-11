import type { Evidence } from "@/content/schema";
import { EvidenceCard, type EvidenceLabels } from "@/components/EvidenceCard/EvidenceCard";
import { TiltList } from "./TiltList";
import styles from "./EvidenceGrid.module.css";

const WIDE = new Set<Evidence["kind"]>(["screenshot", "video", "code"]);

/**
 * Evidence laid out to be read: live pages, video and code full width, smaller artefacts side by side.
 * Each card tilts towards the mouse in 3D (TiltList); the cards themselves render here, on the server.
 */
export function EvidenceGrid({ items, labels }: { items: Evidence[]; labels: EvidenceLabels }) {
  return (
    <TiltList className={styles.grid}>
      {items.map((item) => (
        <li key={item.id} className={WIDE.has(item.kind) ? styles.wide : undefined}>
          <EvidenceCard item={item} labels={labels} />
        </li>
      ))}
    </TiltList>
  );
}
