"use client";

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import styles from "./EvidenceDeck.module.css";

type EvidenceFanProps = {
  /** The cards, already rendered on the server, so only the motion ships as JavaScript. */
  cards: { id: string; card: ReactNode }[];
  hint: string;
};

/** Must match the media query that lays the deck out as a fan in EvidenceDeck.module.css. */
const FAN_QUERY = "(min-width: 64rem)";
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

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

const matches = (query: string) => window.matchMedia(query).matches;

/**
 * Real artefacts in 3D.
 *
 * On a large screen they stand in a fan. With a mouse, moving across the deck brings each card to the front
 * and tilts the deck towards the pointer; a click or tap on a card at the side brings it forward, and on the
 * front card opens its source. Keyboard focus brings a card forward too.
 *
 * On a phone they are a row to swipe, each card turning as it passes the middle.
 *
 * The first time the deck comes into view the cards are dealt out. With reduced motion nothing moves: the
 * fan is still shown, still, and a card comes forward at once when chosen. Without JavaScript the fan or
 * row is simply shown.
 */
export function EvidenceFan({ cards: items, hint }: EvidenceFanProps) {
  const middle = Math.floor((items.length - 1) / 2);
  const [active, setActive] = useState(middle);
  const [stage, setStage] = useState<"static" | "stacked" | "dealing" | "open">("static");
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);

  // Deal the cards out the first time the deck comes into view. Until then they wait in a pile; if the
  // deck is already on screen when the page loads, they are simply shown, so nothing jumps.
  useEffect(() => {
    const element = stageRef.current;
    if (!element || !matches(MOTION_QUERY) || !("IntersectionObserver" in window)) return;
    const { top, bottom } = element.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) return;

    let settle: ReturnType<typeof setTimeout> | undefined;
    setStage("stacked");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setStage("dealing");
        settle = setTimeout(() => setStage("open"), 900 + items.length * 90);
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(settle);
    };
  }, [items.length]);

  // The row's turn is tied to scrolling in CSS where the browser can do that. Elsewhere (Firefox, older
  // Safari) each card's distance from the middle is measured as the row scrolls, and CSS turns it.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || CSS.supports("animation-timeline: view()")) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      if (matches(FAN_QUERY) || !matches(MOTION_QUERY)) return;
      const box = row.getBoundingClientRect();
      const centre = box.left + box.width / 2;
      for (const item of Array.from(row.children) as HTMLElement[]) {
        const rect = item.getBoundingClientRect();
        // 0 in the middle, ±1 as the card meets the row's edge: the same range the CSS animation covers.
        const offset = Math.max(-1, Math.min(1, (rect.left + rect.width / 2 - centre) / ((box.width + rect.width) / 2)));
        item.style.setProperty("--r", offset.toFixed(3));
        item.style.setProperty("--a", Math.abs(offset).toFixed(3));
        item.style.setProperty("--zi", String(Math.round((1 - Math.abs(offset)) * 10)));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    row.dataset.swing = "measured";
    measure();
    row.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !matches(FAN_QUERY) || !matches(MOTION_QUERY)) return;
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
    // In the fan, a card at the side comes forward first; only the front card's link is followed.
    if (index !== active && matches(FAN_QUERY) && (event.target as HTMLElement).closest("a")) {
      event.preventDefault();
      setActive(index);
    }
  }

  function onFocus(event: FocusEvent<HTMLLIElement>, index: number) {
    // Keyboard focus brings a card forward; a press is handled by the click.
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
      <ul ref={rowRef} className={styles.deck}>
        {items.map((item, index) => (
          <li
            key={item.id}
            className={styles.item}
            data-active={index === active ? "" : undefined}
            data-far={Math.abs(index - active) > 3 ? "" : undefined}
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
