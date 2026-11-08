"use client";

import { useEffect } from "react";

const OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: "0px 0px -6% 0px",
  threshold: 0.06,
};

function revealNode(node: Element) {
  node.classList.add("reveal-visible");
  node.setAttribute("data-reveal-ready", "");
}

/**
 * Reveals `[data-reveal]` blocks as they scroll into view.
 *
 * Pages stream their content in after navigation (and filters like ?category= swap it without
 * changing the path), so blocks keep appearing after the first render. A MutationObserver picks
 * up every new block instead of scanning the page once, which used to leave them invisible
 * until a manual refresh.
 */
export function ScrollRevealRoot() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer =
      reduced || typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            for (const entry of entries) {
              // Reveal blocks that are on screen, and blocks already scrolled past.
              if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
              revealNode(entry.target);
              observer?.unobserve(entry.target);
            }
          }, OBSERVER_OPTIONS);
    const watching = new WeakSet<Element>();

    function scan() {
      document.querySelectorAll("[data-reveal]:not([data-reveal-ready])").forEach((node) => {
        if (!observer) return revealNode(node);
        if (watching.has(node)) return;
        watching.add(node);
        observer.observe(node);
      });
    }

    scan();

    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer?.disconnect();
    };
  }, []);

  return null;
}
