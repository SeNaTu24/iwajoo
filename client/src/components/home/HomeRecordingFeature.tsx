import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { EventRecording } from "@/components/content/EventRecording";
import { PAST_EVENTS } from "@/lib/content/events";

/** Opening of the stage: one real recording, at the largest scale on the page. */
export function HomeRecordingFeature() {
  const event = PAST_EVENTS[0];
  if (!event) return null;

  return (
    <Section tier="standard" className="pb-0 md:pb-0">
      <PageContainer>
        <EventRecording event={event} variant="feature" />
      </PageContainer>
    </Section>
  );
}
