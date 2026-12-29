import { note, thud, whoosh } from "./sounds";

/** Matches the tile timing of `.skills-tile` in globals.css: first tile out, and distance between tiles, in percent. */
const firstTile = 12;
const tileGap = 1.3;

function measure() {
  const line = innerHeight * 0.55;
  const section = [...document.querySelectorAll("main > section")].filter((element) => element.getBoundingClientRect().top < line).length;
  const cards = [...document.querySelectorAll(".work-card")].filter(
    (card) => card.getBoundingClientRect().top <= parseFloat(getComputedStyle(card).top) + 2,
  ).length;

  let tiles = 0;
  const scene = document.querySelector(".skills-scene")?.getBoundingClientRect();
  if (scene && scene.height > innerHeight * 1.5) {
    const percent = (-scene.top / (scene.height - innerHeight)) * 100;
    const total = document.querySelectorAll(".skills-tile").length;
    tiles = Math.min(total, Math.max(0, Math.floor((percent - firstTile) / tileGap) + 1));
  }
  return { section, cards, tiles };
}

/** Plays along with the page: a whoosh per section, a thud per project card and a note per skill. Returns a cleanup. */
export function playScrollSounds(ready: () => AudioContext | null) {
  let last = measure();
  let frame = 0;
  let quietUntil = 0;
  let jumping = false;
  let jumpTimer: ReturnType<typeof setTimeout> | undefined;

  const update = () => {
    frame = 0;
    const now = measure();
    const before = last;
    last = now;
    const context = ready();
    if (!context || jumping || performance.now() < quietUntil) return;

    let pause = 0;
    if (now.cards > before.cards) {
      thud(context);
      pause = 120;
    } else if (now.section !== before.section) {
      whoosh(context);
      pause = 350;
    } else if (now.tiles > before.tiles) {
      note(context, now.tiles - 1, 0.045);
      pause = 45;
    }
    quietUntil = performance.now() + pause;
  };

  const scroll = () => {
    frame ||= requestAnimationFrame(update);
  };

  // A menu link rushes past everything: one whoosh instead of all the sounds on the way.
  const landed = () => {
    if (!jumping) return;
    clearTimeout(jumpTimer);
    jumping = false;
    last = measure();
  };
  const click = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || !event.target.closest('a[href^="#"]')) return;
    const context = ready();
    if (context) whoosh(context);
    jumping = true;
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(landed, 2000);
  };

  addEventListener("scroll", scroll, { passive: true });
  addEventListener("scrollend", landed);
  addEventListener("click", click);
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(jumpTimer);
    removeEventListener("scroll", scroll);
    removeEventListener("scrollend", landed);
    removeEventListener("click", click);
  };
}
