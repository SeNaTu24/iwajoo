import { useCallback } from "react";

/** Scrolls a section into view, clear of the sticky header. */
export function useHashScroll() {
  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({
      block: "start",
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, []);

  return { scrollToSection };
}
