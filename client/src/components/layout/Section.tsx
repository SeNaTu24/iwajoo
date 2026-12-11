import * as React from "react";

import { cn } from "@/lib/utils";

export type SectionTier = "tight" | "standard" | "act" | "strip";

const tierClasses: Record<SectionTier, string> = {
  tight: "section-tight",
  standard: "section-standard",
  act: "section-act",
  strip: "section-strip",
};

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  tier?: SectionTier;
  as?: React.ElementType;
};

/**
 * Owns vertical rhythm. There is deliberately no background prop — sections are
 * separated by space and scale, not by alternating fills.
 */
export function Section({
  tier = "standard",
  as: Tag = "section",
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag className={cn(tierClasses[tier], className)} {...rest}>
      {children}
    </Tag>
  );
}
