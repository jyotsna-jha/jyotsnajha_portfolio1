import { Clapperboard, FlaskConical, Layers, ScanSearch, Webhook, type LucideIcon } from "lucide-react";
import { techLogos } from "@/content/tech-logos";

/** Skills without a logo of their own. */
const symbols: Readonly<Record<string, LucideIcon>> = {
  "REST APIs": Webhook,
  YOLOE: ScanSearch,
  "Image and video": Clapperboard,
  "Clean architecture": Layers,
  Testing: FlaskConical,
};

export function SkillIcon({ name }: { name: string }) {
  const logo = techLogos[name];
  if (logo) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" fill={logo.color} className="size-6 lg:size-9">
        <path d={logo.path} />
      </svg>
    );
  }
  const Symbol = symbols[name];
  return Symbol ? <Symbol aria-hidden strokeWidth={2} className="size-6 lg:size-9" /> : null;
}
