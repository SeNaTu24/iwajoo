import { PageIntro } from "@/components/layout/PageIntro";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { ProgramsContents } from "@/components/programs/ProgramsContents";
import { RoleSection } from "@/components/content/RoleSection";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { PROGRAMS } from "@/lib/content/programs";
import { PROGRAMS_INTRO } from "@/lib/content/site";
import {
  JOIN_FORM_URL,
  PROGRAMS_ILLUSTRATIVE_IMAGE,
  PROGRAMS_ILLUSTRATIVE_IMAGE_ALT,
} from "@/lib/constants";

export default function Programs() {
  return (
    <>
      <PageIntro
        title="Volunteer with us"
        lead={PROGRAMS_INTRO}
        actions={
          <Button asChild size="lg">
            <a href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer">
              Apply to volunteer
            </a>
          </Button>
        }
      />

      <Section tier="tight">
        <PageContainer>
          <img
            src={PROGRAMS_ILLUSTRATIVE_IMAGE}
            alt={PROGRAMS_ILLUSTRATIVE_IMAGE_ALT}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="mb-12 aspect-[16/9] w-full rounded-xl object-cover lg:mb-16"
          />

          <div className="lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <div className="mb-10 lg:mb-0">
              <div className="lg:sticky lg:top-28">
                <ProgramsContents />
              </div>
            </div>

            <div>
              {PROGRAMS.map((role, index) => (
                <div key={role.slug}>
                  {index > 0 && <Separator className="my-14" />}
                  <RoleSection role={role} />
                </div>
              ))}
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
