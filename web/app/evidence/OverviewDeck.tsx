"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

// The deck repeats cards that are further down the page, so it is not part of the page's HTML: it loads
// once the page is up. That keeps the evidence page's first response small enough to arrive in one round
// trip; with the deck's markup in it, it needs a second.
const OverviewCards = dynamic(() => import("./OverviewCards").then((module) => module.OverviewCards), {
  ssr: false,
});

/** The 3D deck at the top of the evidence page; the slot keeps its space while it loads. */
export function OverviewDeck() {
  const [ready, setReady] = useState(false);

  // Loaded when the browser is next idle, so it never competes with the page's own first paint.
  useEffect(() => {
    // Safari has no requestIdleCallback; a short timeout does the same job there.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setReady(true), 200);
    return () => clearTimeout(id);
  }, []);

  return <div className={styles.deckSlot}>{ready ? <OverviewCards /> : null}</div>;
}
