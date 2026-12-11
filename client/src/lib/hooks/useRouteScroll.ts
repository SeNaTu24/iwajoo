import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * On a route change: jump to the top, unless the URL carries a hash — in which
 * case scroll that section into view after the page has painted.
 */
export function useRouteScroll() {
  const [pathname] = useLocation();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const frame = requestAnimationFrame(() => {
      const element = document.getElementById(hash);
      element?.scrollIntoView({ block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);
}
