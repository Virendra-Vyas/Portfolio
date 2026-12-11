import { evidencePage, getEvidence } from "@/content/evidence";
import { EvidenceDeck } from "@/components/EvidenceDeck/EvidenceDeck";

/** The overview deck's cards, loaded on demand by OverviewDeck. */
export function OverviewCards() {
  return (
    <EvidenceDeck
      items={evidencePage.overview.ids.map(getEvidence)}
      labels={evidencePage}
      hint={evidencePage.deck.hint}
      sharesImages
    />
  );
}
