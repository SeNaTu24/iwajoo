import type { Stat } from "@/lib/content/types";
import { CountUp } from "@/components/motion/CountUp";
import { Caption } from "@/components/typography";
import { cn } from "@/lib/utils";

export function StatGrid({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-x-8 gap-y-7 md:grid-cols-4", className)}>
      {stats.map((stat) => (
        <div key={stat.label}>
          <dd className="font-display text-2xl font-bold leading-none tracking-tight md:text-3xl">
            <CountUp value={stat.value} />
          </dd>
          <dt className="mt-2">
            <Caption className="text-muted-foreground">{stat.label}</Caption>
          </dt>
        </div>
      ))}
    </dl>
  );
}
