import type { Evidence } from "@/content/schema";
import { EvidenceCard, type EvidenceLabels } from "@/components/EvidenceCard/EvidenceCard";
import { EvidenceFan } from "./EvidenceFan";

type EvidenceDeckProps = {
  items: Evidence[];
  labels: EvidenceLabels;
  hint: string;
  /** The full cards are on the same page, so the deck reuses their images (see EvidenceCard). */
  sharesImages?: boolean;
};

/** Real artefacts in a 3D fan (see EvidenceFan). The cards render here, on the server. */
export function EvidenceDeck({ items, labels, hint, sharesImages = false }: EvidenceDeckProps) {
  return (
    <EvidenceFan
      cards={items.map((item) => ({ id: item.id, card: <EvidenceCard item={item} labels={labels} variant="deck" sharesImages={sharesImages} /> }))}
      hint={hint}
    />
  );
}
