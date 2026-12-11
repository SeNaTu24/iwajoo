import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { PillarIndex } from "@/components/content/PillarIndex";
import { StatGrid } from "@/components/content/StatGrid";
import { Separator } from "@/components/ui/separator";
import { H3, P } from "@/components/typography";
import { PILLARS } from "@/lib/content/pillars";
import { STATS } from "@/lib/content/stats";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const pillarDestinations = [
  { href: "/resources", label: "Explore resources" },
  { href: "/events", label: "Watch the workshop" },
  { href: "/programs", label: "Explore volunteer roles" },
];

/**
 * The rail stays on the page ground; the three passages sit together on one
 * raised reading surface. One surface owns the group, so the passages are not
 * three nested cards.
 */
export function HomePillars() {
  const activeId = useActiveSection(PILLARS.map((pillar) => pillar.id));

  return (
    <Section tier="standard" className="pt-0 md:pt-0">
      <PageContainer>
        <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <div className="mb-8 lg:mb-0">
            <div className="lg:sticky lg:top-28">
              <div className="lg:hidden">
                <PillarIndex
                  items={PILLARS}
                  activeId={activeId}
                  variant="bar"
                  label="Our purpose"
                />
              </div>
              <div className="hidden lg:block">
                <PillarIndex
                  items={PILLARS}
                  activeId={activeId}
                  variant="rail"
                  label="Our purpose"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-card-border bg-card p-6 shadow-sm md:p-9">
            {PILLARS.map((pillar, index) => (
              <div key={pillar.id}>
                {index > 0 && (
                  <Separator className={index === 2 ? "my-10" : "my-8"} />
                )}
                <article id={pillar.id} className="scroll-mt-28">
                  {/* h3 size inside the card, but h2 for a valid heading order */}
                  <H3 as="h2">{pillar.name}</H3>
                  <P className="mt-3 max-w-measure text-muted-foreground">
                    {pillar.description}
                  </P>

                  {index === 2 && <StatGrid stats={STATS} className="mt-8" />}

                  <Link
                    href={pillarDestinations[index].href}
                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {pillarDestinations[index].label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
