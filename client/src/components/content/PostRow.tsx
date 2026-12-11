import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import type { Post } from "@/lib/content/types";
import { Badge } from "@/components/ui/badge";
import { Caption, H2, H3, Meta, Small } from "@/components/typography";
import { cn } from "@/lib/utils";

type PostRowProps = {
  post: Post;
  variant?: "feature" | "row";
  headingLevel?: "h2" | "h3";
};

function Byline({ post }: { post: Post }) {
  return (
    <Meta className="text-muted-foreground">
      {post.author} · {post.date} · {post.readTime}
    </Meta>
  );
}

export function PostRow({ post, variant = "row", headingLevel = "h3" }: PostRowProps) {
  const Heading = headingLevel === "h2" ? H2 : H3;

  if (variant === "feature") {
    return (
      <article className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
        <Link
          href={`/blog/${post.slug}`}
          className="group block overflow-hidden rounded-xl bg-muted"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={post.image}
            alt=""
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
        <div>
          <Badge variant="secondary" className="mb-4">
            {post.category}
          </Badge>
          <Heading>
            <Link
              href={`/blog/${post.slug}`}
              className="underline-offset-4 hover:underline"
            >
              {post.title}
            </Link>
          </Heading>
          <Small className="mt-4 max-w-measure text-muted-foreground">{post.excerpt}</Small>
          <div className="mt-5">
            <Byline post={post} />
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Read article
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article>
      <Link
        href={`/blog/${post.slug}`}
        className={cn(
          "group flex min-h-[64px] flex-col justify-center gap-2 py-5 transition-colors hover:bg-muted/40",
        )}
      >
        <Caption className="text-muted-foreground">
          {post.category} · {post.date}
        </Caption>
        <H3 className="underline-offset-4 group-hover:underline">{post.title}</H3>
        <Small className="max-w-measure text-muted-foreground">{post.excerpt}</Small>
      </Link>
    </article>
  );
}
