import { Link } from "wouter";

import { PageIntro } from "@/components/layout/PageIntro";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { EventRecording } from "@/components/content/EventRecording";
import { Reveal } from "@/components/motion/Reveal";
import { Separator } from "@/components/ui/separator";
import { H2, H3, P } from "@/components/typography";
import { PAST_EVENTS, UPCOMING_EVENTS } from "@/lib/content/events";
import {
  EVENTS_INTRO,
  EVENTS_UPCOMING_BODY,
  EVENTS_UPCOMING_HEADING,
} from "@/lib/content/site";

export default function Events() {
  return (
    <>
      <PageIntro title="Events & Highlights" lead={EVENTS_INTRO} />

      <Section tier="standard">
        <PageContainer>
          <H2>Upcoming Events</H2>

          {UPCOMING_EVENTS.length === 0 ? (
            <div className="mt-6 max-w-measure">
              <H3>{EVENTS_UPCOMING_HEADING}</H3>
              <P className="mt-3 text-muted-foreground">{EVENTS_UPCOMING_BODY}</P>
              <Link
                href="/join"
                className="mt-5 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Join Community
              </Link>
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {UPCOMING_EVENTS.map((event) => (
                <li key={event.slug} className="border-b border-border pb-3">
                  <H3>{event.title}</H3>
                  <P className="mt-1 text-sm text-muted-foreground">
                    {event.date} · {event.time}
                  </P>
                </li>
              ))}
            </ul>
          )}
        </PageContainer>
      </Section>

      <Separator />

      <Section tier="standard">
        <PageContainer>
          <H2 className="mb-10">Past Events</H2>
          {PAST_EVENTS.map((event) => (
            <Reveal key={event.slug}>
              <EventRecording event={event} variant="full" />
            </Reveal>
          ))}
        </PageContainer>
      </Section>
    </>
  );
}
