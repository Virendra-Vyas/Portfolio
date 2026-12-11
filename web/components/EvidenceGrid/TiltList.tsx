"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Where tilting follows a mouse; touch, pens and reduced motion leave the cards flat. */
const TILT_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * A list whose items tilt in 3D towards the mouse, like a card picked up off the table. The pointer's
 * place over an item is written to --tx and --ty (each -1 to 1) and CSS does the rest; leaving the item
 * lays it flat again.
 */
export function TiltList({ className, children }: { className: string; children: ReactNode }) {
  const current = useRef<HTMLElement | null>(null);

  function settle() {
    current.current?.style.setProperty("--tx", "0");
    current.current?.style.setProperty("--ty", "0");
    current.current?.removeAttribute("data-tilting");
    current.current = null;
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia(TILT_QUERY).matches) return;
    let item = event.target as HTMLElement | null;
    while (item && item.parentElement !== event.currentTarget) item = item.parentElement;
    if (item !== current.current) settle();
    if (!item) return;
    current.current = item;
    const rect = item.getBoundingClientRect();
    item.style.setProperty("--tx", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
    item.style.setProperty("--ty", (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
    item.setAttribute("data-tilting", "");
  }

  return (
    <ul className={className} onPointerMove={onPointerMove} onPointerLeave={settle}>
      {children}
    </ul>
  );
}
