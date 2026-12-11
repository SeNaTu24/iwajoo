import type { Post } from "@/lib/content/types";

/** "https://www.artificialintelligence-news.com/" -> "artificialintelligence-news.com" */
export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** "1K+" -> { number: 1, suffix: "K+" }  ·  "3" -> { number: 3, suffix: "" } */
export function parseStatValue(value: string): { number: number; suffix: string } {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { number: 0, suffix: value };
  return { number: Number(match[1]), suffix: match[2] };
}

export function getPostPosition(
  posts: Post[],
  slug: string,
): { previous?: Post; next?: Post } {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return {
    previous: posts[index + 1],
    next: posts[index - 1],
  };
}
