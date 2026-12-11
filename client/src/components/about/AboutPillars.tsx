import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { PillarIndex } from "@/components/content/PillarIndex";
import { StatGrid } from "@/components/content/StatGrid";
import { Separator } from "@/components/ui/separator";
import { H2, P } from "@/components/typography";
import { PILLARS } from "@/lib/content/pillars";
import { STATS } from "@/lib/content/stats";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const destinations = [
  { href: "/resources", label: "Explore resources" },
  { href: "/events", label: "Watch the workshop" },
  { href: "/programs", label: "Explore volunteer roles" },
];

/** Different mechanism from Home: a horizontal sticky bar, not a vertical rail. */
const measures = ["max-w-measure", "max-w-measure-narrow", "max-w-measure"];
const offsets = ["lg:ml-0", "lg:ml-16", "lg:ml-8"];

export function AboutPillars() {
  const activeId = useActiveSection(PILLARS.map((pillar) => pillar.id));

  return (
    <>
      <Section tier="tight" className="pb-0">
        <PageContainer>
          <H2>Our purpose</H2>
        </PageContainer>
      </Section>

      <div className="sticky top-16 z-30 hidden border-b border-border bg-background/85 backdrop-blur-md md:top-20 lg:block">
        <PageContainer>
          <div className="py-2">
            <PillarIndex
              items={PILLARS}
              activeId={activeId}
              variant="bar"
              label="Our purpose"
            />
          </div>
        </PageContainer>
      </div>

      <Section tier="standard">
        <PageContainer>
          <div>
            {PILLARS.map((pillar, index) => (
              <div key={pillar.id}>
                {index > 0 && <Separator className="my-14" />}
                <article id={pillar.id} className={cn("scroll-mt-40", offsets[index])}>
                  <H2>{pillar.name}</H2>
                  <P className={cn("mt-4 text-muted-foreground", measures[index])}>
                    {pillar.description}
                  </P>

                  {index === 2 && <StatGrid stats={STATS} className="mt-10" />}

                  <Link
                    href={destinations[index].href}
                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {destinations[index].label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
