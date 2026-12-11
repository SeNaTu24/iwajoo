import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { parseStatValue } from "@/lib/format";

/**
 * Counts a figure up once when it scrolls into view, preserving its written
 * suffix ("1K+" keeps the "K+"). Reduced motion shows the final figure at once.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const { number, suffix } = React.useMemo(() => parseStatValue(value), [value]);
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  // Start on the real figure so a value is never shown wrong — in print, in a
  // screenshot, or if the observer never fires. It only counts from zero once
  // it is actually on screen.
  const [displayed, setDisplayed] = React.useState(number);

  React.useEffect(() => {
    if (!isInView || shouldReduceMotion) return;
    setDisplayed(0);
    const controls = animate(0, number, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest: number) => setDisplayed(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, number, shouldReduceMotion]);

  const shown = shouldReduceMotion ? number : displayed;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {shown}
      {suffix}
    </span>
  );
}
