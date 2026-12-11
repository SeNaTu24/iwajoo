import * as React from "react";
import { cubicBezier, motion, useReducedMotion } from "framer-motion";

const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  li: motion.li,
} as const;

type RevealTag = keyof typeof motionTags;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: RevealTag;
};

const ease = cubicBezier(0.16, 0.84, 0.44, 1);

/**
 * A single opacity + 8px rise, played once per element. Under
 * prefers-reduced-motion it renders the final state with no transition.
 */
export function Reveal({
  children,
  className,
  id,
  delay = 0,
  y = 8,
  once = true,
  as = "div",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} id={id}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motionTags[as];

  return (
    <MotionTag
      className={className}
      id={id}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease }}
    >
      {children}
    </MotionTag>
  );
}
