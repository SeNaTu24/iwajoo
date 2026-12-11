import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { H1, H2, Meta, P } from "@/components/typography";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

type LegalPageProps = {
  title: string;
  updated: string;
  draftNote?: string;
  sections: LegalSection[];
};

/**
 * Shared reading layout for the policy pages. These are plain documents, so the
 * measure is capped and there is no decorative chrome around them.
 */
export function LegalPage({ title, updated, draftNote, sections }: LegalPageProps) {
  return (
    <Section tier="standard" className="pt-24 md:pt-32">
      <PageContainer size="narrow">
        <H1>{title}</H1>
        <div className="mt-4">
          <Meta className="text-muted-foreground">Last updated {updated}</Meta>
        </div>

        {draftNote && (
          <div className="mt-8 rounded-lg border border-border bg-muted/60 p-4">
            <P className="text-sm text-muted-foreground">{draftNote}</P>
          </div>
        )}

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <H2>{section.heading}</H2>
              {section.paragraphs.map((paragraph) => (
                <P key={paragraph} className="mt-3 text-muted-foreground">
                  {paragraph}
                </P>
              ))}
            </section>
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}
