import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Caption, Small } from "@/components/typography";
import type { Post } from "@/lib/content/types";

type ArticleNavProps = {
  previous?: Post;
  next?: Post;
};

export function ArticleNav({ previous, next }: ArticleNavProps) {
  return (
    <nav aria-label="Article navigation" className="mt-16 border-t border-border pt-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/blog/${previous.slug}`}
            className="group flex flex-col gap-1 py-2 transition-colors hover:text-primary"
          >
            <Caption className="inline-flex items-center gap-1.5 text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous article
            </Caption>
            <Small className="font-medium">{previous.title}</Small>
          </Link>
        ) : (
          <span />
        )}

        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="group flex flex-col gap-1 py-2 text-left transition-colors hover:text-primary sm:items-end sm:text-right"
          >
            <Caption className="inline-flex items-center gap-1.5 text-muted-foreground">
              Next article
              <ArrowRight className="h-3.5 w-3.5" />
            </Caption>
            <Small className="font-medium">{next.title}</Small>
          </Link>
        )}
      </div>

      <Link
        href="/blog"
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>
    </nav>
  );
}
