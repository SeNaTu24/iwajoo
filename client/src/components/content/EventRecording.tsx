import * as React from "react";
import { Link } from "wouter";
import { ArrowRight, Play } from "lucide-react";

import type { EventRecord } from "@/lib/content/types";
import { getEventPoster } from "@/lib/content/events";
import { H2, Meta, P } from "@/components/typography";
import { cn } from "@/lib/utils";

type EventRecordingProps = {
  event: EventRecord;
  /** feature = still that links through (home stage); full = inline playback (events page) */
  variant?: "feature" | "full";
};

/**
 * Colours are all token-driven, so this object works on the light Events page and
 * inside the dark home stage without a tone prop.
 */
export function EventRecording({ event, variant = "feature" }: EventRecordingProps) {
  const [isPlaying, setIsPlaying] = React.useState(false);
  // maxresdefault does not exist for every video; fall back to the guaranteed
  // still rather than showing an empty media surface.
  const [posterSrc, setPosterSrc] = React.useState(() => getEventPoster(event.videoId));
  const headingId = `event-${event.slug}-title`;

  const media = isPlaying ? (
    <div className="aspect-video w-full overflow-hidden rounded-xl bg-foreground/10">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${event.videoId}?autoplay=1&rel=0`}
        title={event.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        className="h-full w-full"
      />
    </div>
  ) : (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-foreground/10">
      <img
        src={posterSrc}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => {
          const fallback = `https://img.youtube.com/vi/${event.videoId}/hqdefault.jpg`;
          setPosterSrc((current) => (current === fallback ? current : fallback));
        }}
        className="h-full w-full object-cover"
      />

      {variant === "full" ? (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Watch recording: ${event.title}`}
          className="group absolute inset-0 flex items-center justify-center bg-foreground/10 transition-colors hover:bg-foreground/20"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-background shadow-md">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </button>
      ) : (
        <Link
          href="/events"
          aria-label={`Watch recording: ${event.title}`}
          className="group absolute inset-0 flex items-center justify-center bg-foreground/10 transition-colors hover:bg-foreground/20"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground text-background shadow-md">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </span>
        </Link>
      )}
    </div>
  );

  const metaBlock = (
    <div>
      <Meta className="text-muted-foreground">
        {event.category} · {event.date}
      </Meta>
      <H2 id={headingId} className="mt-3">
        {event.title}
      </H2>
      <P className="mt-4 max-w-measure text-muted-foreground">{event.description}</P>

      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
        <div>
          <dt>
            <Meta className="text-muted-foreground">Date</Meta>
          </dt>
          <dd className="mt-1 text-sm">{event.date}</dd>
        </div>
        <div>
          <dt>
            <Meta className="text-muted-foreground">Time</Meta>
          </dt>
          <dd className="mt-1 text-sm">{event.time}</dd>
        </div>
      </dl>

      {variant === "feature" ? (
        <Link
          href="/events"
          className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Watch recording
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : (
        <a
          href={event.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Open on YouTube
          <span className="sr-only">Opens in a new tab</span>
        </a>
      )}
    </div>
  );

  if (variant === "full") {
    return (
      <article aria-labelledby={headingId}>
        {metaBlock}
        <div className="mt-8">{media}</div>
      </article>
    );
  }

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start lg:gap-12",
      )}
    >
      {media}
      {metaBlock}
    </article>
  );
}
