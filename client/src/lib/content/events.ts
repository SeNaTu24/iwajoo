import type { EventRecord } from "@/lib/content/types";
import { YOUTUBE_VIDEO_ID, YOUTUBE_WATCH_URL } from "@/lib/constants";

export const PAST_EVENTS: EventRecord[] = [
  {
    slug: "local-language-models-in-africa",
    title: "Making a Case for Local Language Models in Africa",
    description:
      "A workshop on the importance of local language models for Africa's development.",
    date: "Nov 19, 2025",
    time: "2:00 PM - 4:00 PM GMT+1",
    category: "Workshop",
    youtubeUrl: YOUTUBE_WATCH_URL,
    videoId: YOUTUBE_VIDEO_ID,
  },
];

/** Nothing is scheduled yet. The page states that plainly rather than padding. */
export const UPCOMING_EVENTS: EventRecord[] = [];

/** The poster still used on Home and Events before the player is activated. */
export function getEventPoster(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}
