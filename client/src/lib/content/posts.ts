import type { Post, PostCategory, PostCategoryFilter, PostSlug } from "@/lib/content/types";
import { postBodies } from "@/lib/content/postBodies";

/** Post metadata lives here and nowhere else. Bodies come from postBodies.ts. */
const meta: Post[] = [
  {
    postId: "1",
    slug: "african-healthcare-ai" as PostSlug,
    title: "The Rise of AI in African Healthcare: Transforming Patient Care",
    excerpt:
      "Exploring how artificial intelligence is revolutionizing healthcare delivery across Africa, from diagnostic tools to telemedicine solutions that reach remote communities.",
    author: "Dr. Amina Kone",
    date: "December 10, 2024",
    readTime: "5 min read",
    category: "Healthcare" as PostCategory,
    image: "/healthcare.avif",
    featured: true,
  },
  {
    postId: "2",
    slug: "african-language-models" as PostSlug,
    title: "Building Inclusive AI: Lessons from African Language Models",
    excerpt:
      "How African researchers are developing AI models that understand and process local languages like Swahili, Yoruba, and Amharic, making technology truly accessible.",
    author: "Prof. Kwame Asante",
    date: "December 8, 2024",
    readTime: "7 min read",
    category: "Research" as PostCategory,
    image: "/African lang model.avif",
    featured: false,
  },
  {
    postId: "3",
    slug: "ai-ethics-african-context" as PostSlug,
    title: "AI Ethics in African Context: Building Responsible Technology",
    excerpt:
      "Examining the unique ethical considerations for AI development in Africa, from data privacy to cultural sensitivity and algorithmic bias.",
    author: "Fatima Hassan",
    date: "December 5, 2024",
    readTime: "6 min read",
    category: "Ethics" as PostCategory,
    image: "/ai ethics.avif",
    featured: false,
  },
];

export const POSTS: Post[] = meta;

export function getPostBody(slug: PostSlug): string {
  return postBodies[slug];
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export const POST_CATEGORIES: PostCategoryFilter[] = [
  "All",
  "Healthcare",
  "Research",
  "Ethics",
];

/** Old numeric URLs (/blog/1) keep resolving after the move to slugs. */
export const LEGACY_POST_IDS: Record<string, PostSlug> = {
  "1": "african-healthcare-ai",
  "2": "african-language-models",
  "3": "ai-ethics-african-context",
};

export const FEATURED_POST = POSTS.find((post) => post.featured) ?? POSTS[0];
