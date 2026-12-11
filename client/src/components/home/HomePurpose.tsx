import { Link } from "wouter";

import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Display, Lead } from "@/components/typography";
import { HERO_STATEMENT, SITE_NAME } from "@/lib/content/site";

/**
 * The opening statement. No photograph, no rotating headline, no browser chrome
 * and no stats strip — the scale of the type is the visual event.
 */
export function HomePurpose() {
  return (
    <Section tier="act" className="pb-12 pt-14 md:pb-16 md:pt-20">
      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-16">
          <Reveal>
            <Display as="h1" className="text-balance">
              {SITE_NAME}
              <span className="mt-3 block font-sans text-base font-medium tracking-normal text-muted-foreground md:mt-4 md:text-lg">
                Africa&rsquo;s Window into AI
              </span>
            </Display>
          </Reveal>

          <Reveal delay={0.1} className="lg:pt-3">
            <Lead className="max-w-measure-narrow text-muted-foreground">
              {HERO_STATEMENT}
            </Lead>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/about">About iwájóó</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </PageContainer>
    </Section>
  );
}
