import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Caption, H2, H3, Meta, Small } from "@/components/typography";
import { FEATURED_POST, POSTS } from "@/lib/content/posts";

/**
 * Closing half of the stage. The featured article pairs an image with its full
 * information; the two remaining posts sit beneath that text column so they stay
 * visibly subordinate instead of becoming a three-up card row.
 */
export function HomeWriting() {
  const featured = FEATURED_POST;
  const others = POSTS.filter((post) => post.slug !== featured.slug);

  return (
    <Section tier="tight">
      <PageContainer>
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <H2>Latest writing</H2>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            All posts
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="block overflow-hidden rounded-xl"
            tabIndex={-1}
            aria-hidden="true"
          >
            <img
              src={featured.image}
              alt=""
              className="aspect-[4/3] w-full object-cover"
            />
          </Link>

          <div>
            <Badge variant="outline">{featured.category}</Badge>

            <H3 className="mt-4">
              <Link
                href={`/blog/${featured.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {featured.title}
              </Link>
            </H3>

            <Small className="mt-3 max-w-measure text-muted-foreground">
              {featured.excerpt}
            </Small>

            <div className="mt-4">
              <Meta className="block text-muted-foreground">
                {featured.author} · {featured.date} · {featured.readTime}
              </Meta>
            </div>

            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Read article
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <div className="mt-9 border-t border-border">
              {others.map((post, index) => (
                <div key={post.slug}>
                  {index > 0 && <Separator />}
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col gap-1.5 py-5"
                  >
                    <Caption className="text-muted-foreground">
                      {post.category} · {post.date}
                    </Caption>
                    <H3 className="underline-offset-4 group-hover:underline">
                      {post.title}
                    </H3>
                    <Small className="max-w-measure text-muted-foreground">
                      {post.excerpt}
                    </Small>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}
