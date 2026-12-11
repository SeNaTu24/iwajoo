import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { H2, P } from "@/components/typography";
import { PROGRAMS } from "@/lib/content/programs";
import { PROGRAMS_INTRO } from "@/lib/content/site";

/**
 * Plain directory, back on the page ground after the dark stage. Reads as a list
 * of real openings, not as another card grid or closing pitch.
 */
export function HomeParticipation() {
  return (
    <Section tier="tight">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
          <div>
            <H2>Volunteer with us</H2>
            <P className="mt-4 max-w-measure-narrow text-muted-foreground">
              {PROGRAMS_INTRO}
            </P>
          </div>

          <ul className="grid sm:grid-cols-2 sm:gap-x-12">
            {PROGRAMS.map((role) => (
              <li key={role.slug}>
                <Link
                  href={`/programs#${role.slug}`}
                  className="group flex min-h-[60px] items-center justify-between gap-4 border-b border-border py-3 text-base transition-colors hover:text-primary"
                >
                  {role.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </Section>
  );
}
