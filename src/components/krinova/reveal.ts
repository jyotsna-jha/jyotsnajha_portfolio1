import type { CSSProperties } from "react";

export type RevealKind = "up" | "left" | "right" | "pop" | "stamp" | "fan";

/** Entrance for an element, played by ScrollReveal once it scrolls into view. `order` delays it behind its neighbours. */
export function reveal(kind: RevealKind, order = 0) {
  return { "data-reveal": kind, style: { "--d": order } as CSSProperties };
}
