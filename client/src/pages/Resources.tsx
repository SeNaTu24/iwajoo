import { PageIntro } from "@/components/layout/PageIntro";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { ResourceRow } from "@/components/content/ResourceRow";
import { Separator } from "@/components/ui/separator";
import { RESOURCES } from "@/lib/content/resources";
import { RESOURCES_INTRO } from "@/lib/content/site";

export default function Resources() {
  return (
    <>
      <PageIntro title="Knowledge at Your Fingertips" lead={RESOURCES_INTRO} />

      <Section tier="standard">
        <PageContainer>
          <ul className="border-t border-border">
            {RESOURCES.map((resource, index) => (
              <li key={resource.id}>
                {index > 0 && <Separator />}
                <ResourceRow resource={resource} />
              </li>
            ))}
          </ul>
        </PageContainer>
      </Section>
    </>
  );
}
