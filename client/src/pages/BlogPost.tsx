import * as React from "react";
import { Link, useLocation, useRoute } from "wouter";

import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ArticleNav } from "@/components/blog/ArticleNav";
import { Button } from "@/components/ui/button";
import { ArticleBody, H1, P } from "@/components/typography";
import {
  getPostBody,
  getPostBySlug,
  LEGACY_POST_IDS,
  POSTS,
} from "@/lib/content/posts";
import { getPostPosition } from "@/lib/format";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const [, navigate] = useLocation();
  const rawSlug = params?.slug ?? "";

  const legacySlug = LEGACY_POST_IDS[rawSlug];
  const post = getPostBySlug(rawSlug) ?? (legacySlug ? getPostBySlug(legacySlug) : undefined);

  React.useEffect(() => {
    if (legacySlug) navigate(`/blog/${legacySlug}`, { replace: true });
  }, [legacySlug, navigate]);

  if (!post) {
    return (
      <Section tier="act" className="pt-24 md:pt-32">
        <PageContainer size="narrow">
          <H1>Article Not Found</H1>
          <P className="mt-4 text-muted-foreground">
            This article is not available. It may have been moved or renamed.
          </P>
          <Button asChild variant="outline" className="mt-8">
            <Link href="/blog">Back to Blog</Link>
          </Button>
        </PageContainer>
      </Section>
    );
  }

  const { previous, next } = getPostPosition(POSTS, post.slug);

  return (
    <Section tier="standard" className="pt-24 md:pt-32">
      <PageContainer size="narrow">
        <ArticleHeader post={post} />

        <img
          src={post.image}
          alt=""
          className="mt-8 aspect-[16/9] w-full rounded-xl object-cover"
        />

        <div className="mt-12">
          <ArticleBody html={getPostBody(post.slug)} />
        </div>

        <ArticleNav previous={previous} next={next} />
      </PageContainer>
    </Section>
  );
}
