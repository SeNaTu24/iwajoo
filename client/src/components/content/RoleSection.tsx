import { ArrowUpRight } from "lucide-react";

import type { ProgramRole } from "@/lib/content/types";
import { JOIN_FORM_URL } from "@/lib/constants";
import { H2, Meta, P, Small } from "@/components/typography";

export function RoleSection({ role }: { role: ProgramRole }) {
  return (
    <section id={role.slug} className="scroll-mt-28">
      <H2>{role.name}</H2>
      <P className="mt-4 max-w-measure text-muted-foreground">{role.description}</P>

      <dl className="mt-6 border-t border-border pt-4">
        <dt>
          <Meta className="text-muted-foreground">Commitment</Meta>
        </dt>
        <dd className="mt-1">
          <Small className="text-foreground">{role.commitment}</Small>
        </dd>
      </dl>

      <a
        href={JOIN_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Apply to volunteer
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        <span className="sr-only">Opens in a new tab</span>
      </a>
    </section>
  );
}
