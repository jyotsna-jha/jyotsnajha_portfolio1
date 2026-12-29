import type { ReactNode } from "react";
import { reveal } from "./reveal";
import { ArrowUpRight } from "lucide-react";
import { brandIcons } from "@/content/brand-icons";

export const edge = "border-[2.5px]";

const fills = { primary: "bg-primary", highlight: "bg-highlight", extra: "bg-extra" } as const;
export type Fill = keyof typeof fills;

export function ButtonLink({ href, fill, newTab, children }: { href: string; fill: Fill; newTab?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      className={`pressable inline-flex h-[3.25rem] items-center gap-2.5 border-2 px-6 font-display text-lg font-medium ${fills[fill]}`}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      <ArrowUpRight aria-hidden size="1.15em" strokeWidth={1.75} />
    </a>
  );
}

export function BrandIcon({ name, className }: { name: keyof typeof brandIcons; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={brandIcons[name]} />
    </svg>
  );
}

/** Heading text whose words rise in one after another. */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <span key={index}>
      <span {...reveal("up", index)} className="inline-block">
        {word}
      </span>{" "}
    </span>
  ));
}

/** Four-pointed sparkle with a hard shadow. */
export function Sparkle({ className }: { className?: string }) {
  const star = "M50 0C55 26 74 45 100 50C74 55 55 74 50 100C45 74 26 55 0 50C26 45 45 26 50 0Z";
  return (
    <svg {...reveal("stamp", 5)} aria-hidden fill="var(--color-ink)" viewBox="0 0 110 110" className={`absolute -rotate-[18deg] overflow-visible ${className ?? ""}`}>
      <path d={star} transform="translate(7 7)" />
      <path d={star} fill="#fff" stroke="var(--color-ink)" strokeWidth={3} strokeLinejoin="round" />
    </svg>
  );
}
