"use client";

import { useEffect } from "react";

/**
 * Plays the entrance of every `data-reveal` element when it scrolls into view, see globals.css.
 * Elements are hidden here rather than in the HTML, so the page is complete without scripts.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-reveal-state", "in");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -7% 0px" },
    );

    for (const element of document.querySelectorAll("[data-reveal]")) {
      const state = element.getAttribute("data-reveal-state");
      // Whatever is already on screen, or was scrolled past, simply stays visible.
      if (state === "in" || (!state && element.getBoundingClientRect().top < innerHeight)) continue;
      element.setAttribute("data-reveal-state", "wait");
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
