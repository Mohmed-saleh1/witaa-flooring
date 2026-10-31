"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: "0px 0px -6% 0px",
  threshold: 0.06,
};

function revealNode(node: Element) {
  node.classList.add("reveal-visible");
  node.setAttribute("data-reveal-ready", "");
}

export function ScrollRevealRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = document.querySelectorAll("[data-reveal]:not([data-reveal-ready])");
    if (!pending.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      pending.forEach(revealNode);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealNode(entry.target);
        observer.unobserve(entry.target);
      }
    }, OBSERVER_OPTIONS);

    pending.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
