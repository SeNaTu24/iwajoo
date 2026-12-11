import * as React from "react";

import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { H1, Lead } from "@/components/typography";

type PageIntroProps = {
  title: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

/**
 * Page openers are asymmetric: the heading holds the left seven columns, the
 * supporting sentence a narrow measure on the right. Not a centred stack.
 */
export function PageIntro({ title, lead, actions, className }: PageIntroProps) {
  return (
    <Section tier="act" className={cn("pb-0 pt-24 md:pb-0 md:pt-32", className)}>
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <H1 className="lg:col-span-7">{title}</H1>
          {(lead || actions) && (
            <div className="lg:col-span-5 lg:pt-3">
              {lead && (
                <Lead className="max-w-measure-narrow text-muted-foreground">{lead}</Lead>
              )}
              {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
            </div>
          )}
        </div>
      </PageContainer>
    </Section>
  );
}
