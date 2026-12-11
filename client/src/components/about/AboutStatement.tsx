import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { H3, Meta } from "@/components/typography";
import { MISSION, VISION } from "@/lib/content/site";
import { ABOUT_ILLUSTRATIVE_IMAGE, ABOUT_ILLUSTRATIVE_IMAGE_ALT } from "@/lib/constants";

/**
 * Mission and vision as two substantial typographic blocks, offset from each
 * other so the pair reads as authored rather than as a two-cell table.
 */
export function AboutStatement() {
  return (
    <Section tier="standard">
      <PageContainer>
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <Meta className="text-muted-foreground">Mission</Meta>
            <H3 as="p" className="mt-3 max-w-measure text-balance">
              {MISSION}
            </H3>
          </article>

          <article className="mt-12 border-t border-border pt-8 lg:col-span-5 lg:col-start-8 lg:mt-20 lg:border-t-0 lg:pt-0">
            <Meta className="text-muted-foreground">Vision</Meta>
            <H3 as="p" className="mt-3 text-balance">
              {VISION}
            </H3>
          </article>
        </div>

        {ABOUT_ILLUSTRATIVE_IMAGE && (
          <img
            src={ABOUT_ILLUSTRATIVE_IMAGE}
            alt={ABOUT_ILLUSTRATIVE_IMAGE_ALT}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="mt-16 aspect-[16/9] w-full rounded-xl object-cover"
          />
        )}
      </PageContainer>
    </Section>
  );
}
