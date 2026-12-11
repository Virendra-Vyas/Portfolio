"use client";

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type MouseEvent, type PointerEvent } from "react";
import type { ReactNode } from "react";
import styles from "./EvidenceDeck.module.css";

type EvidenceFanProps = {
  /** The cards, already rendered on the server, so only the motion ships as JavaScript. */
  cards: { id: string; card: ReactNode }[];
  hint: string;
};

/** Must match the media query that lays the deck out as a fan in EvidenceDeck.module.css. */
const FAN_QUERY = "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Where a card sits by its distance from the front card: across (rem), back (px) and turned (deg).
const ACROSS = [0, 15.5, 24, 30];
const BACK = [60, -150, -280, -380];
const TURN = [0, 42, 50, 56];

function placement(distance: number) {
  const steps = Math.abs(distance);
  const side = Math.sign(distance);
  const far = steps > 3;
  const index = Math.min(steps, 3);
  return {
    "--x": side * (ACROSS[index] + (far ? (steps - 3) * 2 : 0)),
    "--z": BACK[index] - (far ? (steps - 3) * 60 : 0),
    "--ry": side * TURN[index],
    "--o": far ? 0 : 1,
  };
}

/**
 * Real artefacts dealt into a 3D fan. On a large screen with a mouse, moving across the deck brings each
 * card to the front and tilts the whole deck a little towards the pointer; a click on a card at the side
 * brings it forward, and a click on the front card opens its source. Keyboard focus brings a card forward
 * too. On a phone it is a row to swipe, each card turning as it passes the middle. Without JavaScript the
 * fan is simply shown, and with reduced motion nothing moves at all.
 */
export function EvidenceFan({ cards: items, hint }: EvidenceFanProps) {
  const middle = Math.floor((items.length - 1) / 2);
  const [active, setActive] = useState(middle);
  const [stage, setStage] = useState<"static" | "stacked" | "dealing" | "open">("static");
  const stageRef = useRef<HTMLDivElement>(null);

  // Deal the cards out the first time the deck comes into view. Until then they wait in a pile; if the
  // deck is already on screen when the page loads, they are simply shown, so nothing jumps.
  useEffect(() => {
    const element = stageRef.current;
    if (!element || !window.matchMedia(FAN_QUERY).matches || !("IntersectionObserver" in window)) return;
    const { top, bottom } = element.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) return;

    let settle: ReturnType<typeof setTimeout> | undefined;
    setStage("stacked");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setStage("dealing");
        settle = setTimeout(() => setStage("open"), 700 + items.length * 90);
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(settle);
    };
  }, [items.length]);

  const fanned = () => window.matchMedia(FAN_QUERY).matches;

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !fanned()) return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const across = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const down = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    element.style.setProperty("--px", (across * 2 - 1).toFixed(3));
    element.style.setProperty("--py", (down * 2 - 1).toFixed(3));
    // The middle three-quarters of the deck's width spans every card, so the ends are easy to reach.
    const reach = Math.min(1, Math.max(0, (across - 0.125) / 0.75));
    setActive(Math.round(reach * (items.length - 1)));
  }

  function onPointerLeave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  }

  function onClick(event: MouseEvent<HTMLLIElement>, index: number) {
    // A card at the side comes forward first; only the front card's link is followed.
    if (index !== active && fanned() && (event.target as HTMLElement).closest("a")) {
      event.preventDefault();
      setActive(index);
    }
  }

  function onFocus(event: FocusEvent<HTMLLIElement>, index: number) {
    // Keyboard focus brings a card forward; a mouse press is handled by the click.
    if ((event.target as HTMLElement).matches(":focus-visible")) setActive(index);
  }

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-stage={stage}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <ul className={styles.deck}>
        {items.map((item, index) => (
          <li
            key={item.id}
            className={styles.item}
            data-active={index === active ? "" : undefined}
            style={{ "--i": index, ...placement(index - active) } as CSSProperties}
            onClick={(event) => onClick(event, index)}
            onFocus={(event) => onFocus(event, index)}
          >
            {item.card}
          </li>
        ))}
      </ul>
      <p className={styles.hint}>{hint}</p>
    </div>
  );
}
