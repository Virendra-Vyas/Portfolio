"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

/** Where the deck shows as a fan; matches EvidenceDeck's own breakpoint. */
const WIDE_QUERY = "(min-width: 64rem)";

// The deck repeats cards that are further down the page, so it is not part of the page's HTML: on a wide
// screen it loads once the page is up, and a phone never downloads it at all. That keeps the evidence
// page's first response small enough to arrive in one round trip.
const OverviewCards = dynamic(() => import("./OverviewCards").then((module) => module.OverviewCards), {
  ssr: false,
});

/** The 3D deck at the top of the evidence page, on wide screens; the slot keeps its space while it loads. */
export function OverviewDeck() {
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(WIDE_QUERY);
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return <div className={styles.deckSlot}>{wide ? <OverviewCards /> : null}</div>;
}
