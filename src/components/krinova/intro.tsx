"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import cool from "@/assets/avatar/cool.webp";
import happy from "@/assets/avatar/happy.webp";
import hello from "@/assets/avatar/hello.webp";
import { askedKey } from "./intro-script";
import { setSound } from "./site-sound";
import { introDone } from "./sounds";

const choices = [
  { value: "yes", label: "Yes, please", avatar: happy, fill: "bg-highlight" },
  { value: "no", label: "No, thanks", avatar: cool, fill: "bg-white" },
] as const;
type Choice = (typeof choices)[number]["value"];

/**
 * Asks once whether the site may make sound. Browsers keep a page silent until the first click,
 * so the answer is also what lets the hero type itself with sound right after it.
 */
export function Intro() {
  const [stage, setStage] = useState<"open" | "leaving" | "gone">("open");
  const [choice, setChoice] = useState<Choice | null>(null);
  const [hint, setHint] = useState<Choice | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (stage !== "open") {
      dispatchEvent(new Event(introDone));
      return;
    }
    if ("asked" in document.documentElement.dataset) timer.current = setTimeout(setStage, 0, "gone");
    else screen.current?.focus({ preventScroll: true });
    return () => clearTimeout(timer.current);
  }, [stage]);

  function choose(value: Choice) {
    if (choice) return;
    setChoice(value);
    setSound(value === "yes");
    try {
      localStorage.setItem(askedKey, value);
    } catch {
      // Without storage it is simply asked again next time.
    }
    // Long enough to see the tick.
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(setStage, 550, calm ? "gone" : "leaving");
  }

  if (stage === "gone") return null;
  const shown = choice ?? hint;
  return (
    <div
      ref={screen}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-question"
      aria-describedby="intro-note"
      data-leaving={stage === "leaving" || undefined}
      onKeyDown={(event) => event.key === "Escape" && choose("no")}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setStage("gone");
      }}
      className="intro fixed inset-0 z-50 place-items-center overflow-y-auto border-b-[2.5px] bg-cream bg-[radial-gradient(rgb(0_0_0/0.13)_1px,transparent_1.5px)] bg-size-[1.4rem_1.4rem] px-5 pt-4 pb-[14svh] outline-none print:hidden"
    >
      <div className="intro-content w-full max-w-[25rem] text-center lg:max-w-[29rem]">
        <div className="relative mx-auto h-36 w-44 lg:h-44">
          {/* All three are loaded up front, so that the face changes without a gap. */}
          {[
            { value: null, avatar: hello },
            ...choices,
          ].map(({ value, avatar }) => (
            <Image
              key={value ?? "hello"}
              src={avatar}
              alt=""
              loading="eager"
              className={`absolute inset-0 size-full object-contain object-bottom ${shown === value ? "intro-face" : "invisible"}`}
            />
          ))}
        </div>
        <div className="border-[2.5px] bg-white px-5 pt-6 pb-6 shadow-[0.4rem_0.4rem_0_var(--color-ink)] lg:px-8">
          <h2 id="intro-question" className="text-[1.6rem] leading-tight text-balance lg:text-[2rem]">
            Would you like to explore with sound?
          </h2>
          <p id="intro-note" className="mx-auto mt-2 max-w-[21rem] text-sm leading-normal text-balance">
            Soft clicks and typing as you look around. You can change it any time.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {choices.map(({ value, label, fill }) => (
              <button
                key={value}
                type="button"
                aria-pressed={choice === value}
                data-quiet={value === "no" || undefined}
                onClick={() => choose(value)}
                onPointerEnter={() => setHint(value)}
                onPointerLeave={() => setHint(null)}
                onFocus={() => setHint(value)}
                onBlur={() => setHint(null)}
                className={`pressable flex h-[3.25rem] cursor-pointer items-center justify-center gap-2 border-2 font-display text-sm font-medium whitespace-nowrap lg:gap-2.5 lg:text-base ${fill}`}
              >
                <span className={`grid size-5.5 place-items-center border-2 ${choice === value ? "bg-extra" : "bg-white"}`}>
                  {choice === value && <Check aria-hidden strokeWidth={3.5} className="intro-tick size-4" />}
                </span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
