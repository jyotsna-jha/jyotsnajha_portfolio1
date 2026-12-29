"use client";

import { useEffect } from "react";
import { introDone, soundReady, typedKey } from "./sounds";

/** Shows the first letters of one text, with the cursor behind them. */
function show(text: Element, count: number, cursor: boolean) {
  [...text.children].forEach((letter, index) => {
    letter.classList.toggle("untyped", index >= count);
    letter.classList.toggle("typed-last", cursor && index === count - 1);
  });
  if (text instanceof SVGTextElement) {
    const caret = text.nextElementSibling;
    const x = count ? text.getEndPositionOfChar(count - 1).x : text.getStartPositionOfChar(0).x;
    caret?.setAttribute("x", String(x + 0.8));
    caret?.setAttribute("visibility", cursor ? "visible" : "hidden");
  }
}

/** Types every `data-typed` text one after another once the page has loaded. The site sound adds a key press per letter. */
export function HeroTyping() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const order = (element: Element) => Number(element.getAttribute("data-typed"));
    const texts = [...document.querySelectorAll("[data-typed]")].sort((a, b) => order(a) - order(b));
    let timer: ReturnType<typeof setTimeout>;
    /** Whether any letter was typed without its sound. */
    let silent = false;

    const type = (index: number, count: number) => {
      const text = texts[index];
      show(text, count, true);
      if (count) {
        const press = new CustomEvent(typedKey, { cancelable: true, detail: text.children[count - 1].textContent });
        // Cancelled means that the sound was played.
        if (dispatchEvent(press)) silent = true;
      }

      const last = count === text.children.length;
      if (!last) {
        timer = setTimeout(type, 55 + Math.random() * 65, index, count + 1);
      } else {
        // The cursor moves on to the next text, or blinks for a moment at the very end.
        const next = index + 1 < texts.length;
        timer = setTimeout(
          () => {
            show(text, count, false);
            if (next) type(index + 1, 0);
          },
          next ? 220 : 1600,
        );
      }
    };

    const start = (delay: number) => {
      silent = false;
      for (const text of texts) show(text, 0, false);
      if (texts.length) timer = setTimeout(type, delay, 0, 0);
    };

    // Browsers may keep the page silent until the first click: then it is typed again, with sound.
    const replay = () => {
      const visible = texts.some((text) => {
        const { top, bottom } = text.getBoundingClientRect();
        return bottom > 0 && top < innerHeight;
      });
      if (!silent || !visible) return;
      clearTimeout(timer);
      start(300);
    };

    // Everything pops in first, see `.hero-stamp` and `.hero-sticker` in globals.css.
    const begin = () => {
      clearTimeout(timer);
      start(1100);
    };
    // The opening screen comes first, unless it has already left.
    if (document.querySelector(".intro:not([data-leaving])")) addEventListener(introDone, begin, { once: true });
    else begin();
    addEventListener(soundReady, replay);
    return () => {
      clearTimeout(timer);
      removeEventListener(introDone, begin);
      removeEventListener(soundReady, replay);
    };
  }, []);

  return null;
}
