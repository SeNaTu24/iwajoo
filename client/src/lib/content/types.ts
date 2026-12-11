export type RoutePath =
  | "/"
  | "/about"
  | "/programs"
  | "/events"
  | "/resources"
  | "/blog"
  | "/join";

export type SocialIconKey = "x" | "linkedin" | "tiktok" | "instagram" | "substack";

export type PostCategory = "Healthcare" | "Research" | "Ethics";

export type PostCategoryFilter = "All" | PostCategory;

export type PostSlug =
  | "african-healthcare-ai"
  | "african-language-models"
  | "ai-ethics-african-context";

export interface NavItem {
  label: string;
  href: RoutePath;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconKey;
}

export interface Pillar {
  /** Anchor id, also used by the scroll-tracking index. */
  id: string;
  name: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProgramRole {
  slug: string;
  name: string;
  description: string;
  /** The commitment line shown under each role. Wording is fixed. */
  commitment: string;
}

export interface EventRecord {
  slug: string;
  title: string;
  description: string;
  date: string;
  time: string;
  category: string;
  /** Public watch URL. */
  youtubeUrl: string;
  /** YouTube video id, used to derive the poster still and the embed. */
  videoId: string;
}

export interface Resource {
  id: string;
  name: string;
  description: string;
  href: string;
}

export interface Post {
  postId: string;
  slug: PostSlug;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: PostCategory;
  image: string;
  featured: boolean;
}

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type SubmitResult = { ok: true } | { ok: false; message: string };
