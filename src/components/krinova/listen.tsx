"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Square } from "lucide-react";
import { pagePassages, showPassage } from "./page-script";

type Status = "idle" | "reading" | "failed";

/** Women's voices, most natural first: Edge, then Chrome, Apple and older Windows. */
const preferredVoices = [
  /\b(Ava|Emma|Aria|Jenny|Michelle)\b.*Natural/i,
  /\b(Sonia|Libby|Neerja|Natasha|Clara)\b.*Natural/i,
  /Google UK English Female/i,
  /\b(Ava|Samantha|Allison|Serena|Karen|Moira|Tessa|Fiona|Victoria)\b/i,
  /Google US English/i,
  /\b(Zira|Hazel|Heera|Susan|Catherine|Linda)\b/i,
  /female/i,
];

function chooseVoice(offlineOnly: boolean) {
  const voices = speechSynthesis.getVoices().filter(({ lang, localService }) => /^en/i.test(lang) && (localService || !offlineOnly));
  for (const pattern of preferredVoices) {
    const voice = voices.find(({ name }) => pattern.test(name));
    if (voice) return voice;
  }
  return voices[0] ?? null;
}

/** Some browsers load their voices only after being asked. */
function voicesReady() {
  if (speechSynthesis.getVoices().length) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => resolve();
    speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1500);
  });
}

function mark(element: Element | null) {
  document.querySelector("[data-reading-now]")?.removeAttribute("data-reading-now");
  element?.setAttribute("data-reading-now", "");
}

/** Reads the page aloud, scrolling along and highlighting the text being read. */
export function Listen({ className }: { className: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const follow = useRef(true);
  /** Goes up on every start and stop, so that events of an earlier reading are ignored. */
  const session = useRef(0);

  function halt(next: Status) {
    session.current++;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    document.documentElement.removeAttribute("data-reading");
    mark(null);
    setStatus(next);
  }

  async function start() {
    if (!("speechSynthesis" in window)) return setStatus("failed");
    const id = ++session.current;
    speechSynthesis.cancel();
    follow.current = true;
    document.documentElement.setAttribute("data-reading", "");
    setStatus("reading");
    await voicesReady();

    const queue = pagePassages().flatMap(({ element, sentences }) => sentences.map((sentence, index) => ({ element, sentence, first: index === 0 })));
    let position = 0;

    let offlineOnly = false;
    let voice = chooseVoice(offlineOnly);

    const next = () => {
      if (id !== session.current) return;
      const current = queue[position];
      if (!current) return halt("idle");
      mark(current.element);
      if (follow.current && current.first) showPassage(current.element);

      const speech = new SpeechSynthesisUtterance(current.sentence);
      speech.lang = voice?.lang ?? "en-US";
      speech.voice = voice;
      speech.onend = () => {
        if (id !== session.current) return;
        position++;
        next();
      };
      speech.onerror = () => {
        if (id !== session.current) return;
        // The natural voices need internet: carry on with one that is installed.
        if (offlineOnly) return halt("failed");
        offlineOnly = true;
        voice = chooseVoice(offlineOnly);
        next();
      };
      speechSynthesis.speak(speech);
    };
    next();
  }

  useEffect(() => {
    // Whoever scrolls away keeps listening, without being pulled back.
    const letGo = () => {
      follow.current = false;
    };
    const silence = () => {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    };
    addEventListener("wheel", letGo, { passive: true });
    addEventListener("touchmove", letGo, { passive: true });
    addEventListener("pagehide", silence);
    return () => {
      removeEventListener("wheel", letGo);
      removeEventListener("touchmove", letGo);
      removeEventListener("pagehide", silence);
      silence();
    };
  }, []);

  const active = status === "reading";

  // The button scrolls out of view while the page is read, so Esc stops it from anywhere.
  useEffect(() => {
    if (!active) return;
    const stop = (event: KeyboardEvent) => {
      if (event.key === "Escape") halt("idle");
    };
    addEventListener("keydown", stop);
    return () => removeEventListener("keydown", stop);
  }, [active]);

  const label = active ? "Stop reading (Esc)" : "Listen to this page";
  return (
    <>
      <button
        type="button"
        onClick={active ? () => halt("idle") : () => void start()}
        aria-label={label}
        title={label}
        className={`${active ? "bg-primary" : "bg-highlight"} ${className}`}
      >
        {active ? <Square aria-hidden fill="currentColor" className="size-4.5 lg:size-5.5" /> : <Headphones aria-hidden strokeWidth={2} className="size-5.5 lg:size-7" />}
      </button>
      {status === "failed" && (
        <p role="status" className="absolute top-0 right-full mr-3 border-2 bg-white px-3 py-1.5 text-sm font-medium whitespace-nowrap">
          This browser can’t read aloud
        </p>
      )}
    </>
  );
}
