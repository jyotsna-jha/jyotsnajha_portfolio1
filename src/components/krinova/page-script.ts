export type Passage = { element: Element; sentences: string[] };

/** What a listener should hear: no icons, buttons or notes meant for screen readers. */
function spokenText(element: Element) {
  const copy = element.cloneNode(true) as Element;
  copy.querySelectorAll("button, svg, .sr-only, [aria-hidden=true]").forEach((part) => part.remove());
  copy.querySelectorAll("br").forEach((line) => line.replaceWith(" "));
  return (copy.textContent ?? "").replace(/\s+/g, " ").replace(/ [–—] /g, " to ").trim();
}

const asSentence = (text: string) => (/[.!?:]$/.test(text) ? text : `${text}.`);

/** The visible text of the page in reading order. Sections marked `data-read="skip"` are left out. */
export function pagePassages(): Passage[] {
  const passages: Passage[] = [];

  for (const section of document.querySelectorAll('main > section:not([data-read="skip"])')) {
    const found: Passage[] = [];
    for (const element of section.querySelectorAll("h1, h2, h3, p, ul")) {
      if (element.closest("form, dialog, [aria-hidden=true]")) continue;

      if (element.tagName === "UL") {
        const items = [...element.children].map(spokenText).filter(Boolean);
        // Lists of whole sentences are read one by one, short tags as one line.
        if (items.some((item) => item.length > 40)) {
          for (const item of element.children) found.push({ element: item, sentences: [asSentence(spokenText(item))] });
        } else if (items.length) found.push({ element, sentences: [asSentence(items.join(", "))] });
        continue;
      }

      // Buttons in a paragraph of their own are not worth hearing.
      const link = element.querySelector("a");
      const text = spokenText(element);
      if (!text || element.closest("li li, ul li") || (link && spokenText(link) === text)) continue;
      found.push({ element, sentences: asSentence(text).split(/(?<=[.!?])\s+/) });
    }

    // A job or project is introduced by its title, although dates and tags come first on screen.
    for (let i = 1; i < found.length; i++) {
      const group = found[i].element.closest(".work-card, #experience ol > li");
      if (found[i].element.tagName !== "H3" || !group) continue;
      const first = found.findIndex(({ element }) => group.contains(element));
      found.splice(first, 0, ...found.splice(i, 1));
    }

    // On the skills stage the closing line comes after the tools.
    const closing = found.findIndex(({ element }) => element.matches(".skills-outro"));
    if (closing >= 0) found.push(...found.splice(closing, 1));
    passages.push(...found);
  }
  return passages;
}

/** Scrolls a passage into view, also inside the pinned project and skills scenes. */
export function showPassage(element: Element) {
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const card = element.closest<HTMLElement>(".work-card");
  const stack = card?.parentElement;
  if (card && stack && getComputedStyle(card).position === "sticky") {
    const cards = [...stack.children] as HTMLElement[];
    const step = card.offsetHeight + parseFloat(getComputedStyle(cards[1] ?? card).marginTop);
    const start = stack.getBoundingClientRect().top + scrollY;
    scrollTo({ top: start + cards.indexOf(card) * step - parseFloat(getComputedStyle(card).top), behavior });
    return;
  }
  if (element.closest(".skills-stage")) {
    document.getElementById("skills")?.scrollIntoView({ behavior });
    return;
  }
  const { top, bottom } = element.getBoundingClientRect();
  if (top < innerHeight * 0.15 || bottom > innerHeight * 0.75) element.scrollIntoView({ block: "center", behavior });
}
