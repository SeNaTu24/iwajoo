import { ArrowUpRight } from "lucide-react";

import type { Resource } from "@/lib/content/types";
import { getHostname } from "@/lib/format";
import { H3, Meta, Small } from "@/components/typography";

/**
 * The whole row is the hit target, so no repeated "Visit Site" label is needed —
 * the hostname carries the destination instead.
 */
export function ResourceRow({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid min-h-[72px] grid-cols-1 items-start gap-x-6 gap-y-2 py-6 transition-colors hover:bg-muted/40 lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_auto] lg:items-center"
    >
      <H3 className="transition-colors group-hover:text-primary">{resource.name}</H3>
      <Small className="text-muted-foreground">{resource.description}</Small>
      <div className="flex items-center gap-3 lg:justify-end">
        <Meta className="text-muted-foreground">{getHostname(resource.href)}</Meta>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
    </a>
  );
}
