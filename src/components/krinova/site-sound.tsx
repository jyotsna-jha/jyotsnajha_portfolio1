"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { playScrollSounds } from "./scroll-sounds";
import { keyPress, note, pop, soundReady, tick, typedKey } from "./sounds";

const storageKey = "sound";
const changed = "sound-change";

const controls = "a, button, summary, label:has([type=radio])";

export const isSoundOn = () => {
  try {
    return localStorage.getItem(storageKey) !== "off";
  } catch {
    return true;
  }
};

export function setSound(on: boolean) {
  try {
    localStorage.setItem(storageKey, on ? "on" : "off");
  } catch {
    return;
  }
  dispatchEvent(new Event(changed));
}

function subscribe(update: () => void) {
  addEventListener(changed, update);
  addEventListener("storage", update);
  return () => {
    removeEventListener(changed, update);
    removeEventListener("storage", update);
  };
}

/** On and off switch, which also plays the sounds: a tick on links and buttons, a pop when they are clicked, a note on `data-note` elements, and more on scroll. */
export function SiteSound({ className }: { className: string }) {
  const on = useSyncExternalStore(subscribe, isSoundOn, () => true);
  /** Browsers keep a page silent until the first click or key press. This tells whether it still was when the current one began. */
  const wasSilent = useRef(true);
  const button = useRef<HTMLButtonElement>(null);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    let current: Element | null = null;
    let x = -1;
    let y = -1;

    const unlock = () => {
      if (audio.current?.state !== "running") void audio.current?.resume();
    };

    const press = () => {
      wasSilent.current = audio.current?.state !== "running";
      unlock();
    };

    /** Null while sound is off, still locked, or the page is being read aloud. */
    const ready = () => (audio.current?.state === "running" && isSoundOn() && !document.documentElement.hasAttribute("data-reading") ? audio.current : null);

    // Where the browser already trusts the site, sound works right from the start.
    const context = new AudioContext();
    audio.current = context;
    context.onstatechange = () => {
      if (ready()) dispatchEvent(new Event(soundReady));
    };

    const typed = (event: Event) => {
      const context = ready();
      if (!context) return;
      event.preventDefault();
      keyPress(context, (event as CustomEvent<string>).detail === " ");
    };

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
    };

    const over = (event: PointerEvent) => {
      const moved = event.clientX !== x || event.clientY !== y;
      move(event);
      const target = event.target instanceof Element ? event.target.closest(`[data-note], ${controls}`) : null;
      const entered = target !== current;
      current = target;
      // While scrolling, things pass under a resting mouse: that stays silent.
      if (!target || !entered || !moved || event.pointerType !== "mouse") return;
      const context = ready();
      if (!context) return;

      const step = target.getAttribute("data-note");
      if (step === null) tick(context);
      else note(context, Number(step));
    };

    let lastPop = 0;
    const click = (event: MouseEvent) => {
      const control = event.target instanceof Element && event.target.closest(controls);
      // The switch has its own sound, and one click on a label also clicks its radio button.
      if (!control || control === button.current || control.hasAttribute("data-quiet") || !isSoundOn() || event.timeStamp - lastPop < 60) return;
      lastPop = event.timeStamp;
      unlock();
      const context = audio.current;
      void context?.resume().then(() => pop(context));
    };

    const stopScrollSounds = playScrollSounds(ready);
    addEventListener(typedKey, typed);
    addEventListener("pointerdown", press);
    // A touch only counts once the finger is lifted.
    addEventListener("pointerup", unlock);
    addEventListener("keydown", press);
    // Before the click is handled: a button may swap its icon, and the clicked one would be gone.
    addEventListener("click", click, true);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    return () => {
      stopScrollSounds();
      removeEventListener(typedKey, typed);
      removeEventListener("pointerdown", press);
      removeEventListener("pointerup", unlock);
      removeEventListener("keydown", press);
      removeEventListener("click", click, true);
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      context.onstatechange = null;
      void context.close();
      audio.current = null;
    };
  }, []);

  function toggle() {
    // The first click is what makes sound possible, so it must not switch it off again.
    if (on && wasSilent.current) return;
    setSound(!on);
    if (!on && audio.current) {
      note(audio.current, 0);
      note(audio.current, 3, 0.07, 0.1);
      dispatchEvent(new Event(soundReady));
    }
  }

  const Icon = on ? Volume2 : VolumeX;
  return (
    <button ref={button} type="button" onClick={toggle} aria-pressed={on} title={on ? "Turn sound off" : "Turn sound on"} className={`bg-white ${className}`}>
      <Icon aria-hidden strokeWidth={2} className="size-5.5 lg:size-7" />
      <span className="sr-only">Sound effects</span>
    </button>
  );
}
