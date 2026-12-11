import * as React from "react";

import { PageIntro } from "@/components/layout/PageIntro";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { BlogFilters } from "@/components/blog/BlogFilters";
import { PostRow } from "@/components/content/PostRow";
import { Separator } from "@/components/ui/separator";
import { Small } from "@/components/typography";
import { Button } from "@/components/ui/button";
import { POSTS } from "@/lib/content/posts";
import { BLOG_INTRO } from "@/lib/content/site";
import type { PostCategoryFilter } from "@/lib/content/types";

export default function Blog() {
  const [filter, setFilter] = React.useState<PostCategoryFilter>("All");

  const visiblePosts =
    filter === "All" ? POSTS : POSTS.filter((post) => post.category === filter);

  const [leadPost, ...restPosts] = visiblePosts;

  return (
    <>
      <PageIntro title="iwájóó Blog" lead={BLOG_INTRO} />

      <Section tier="standard">
        <PageContainer>
          <BlogFilters value={filter} onChange={setFilter} />

          <Separator className="my-10" />

          {leadPost ? (
            <>
              <PostRow post={leadPost} variant="feature" headingLevel="h2" />
              {restPosts.length > 0 && (
                <div className="mt-14">
                  {restPosts.map((post, index) => (
                    <div key={post.slug}>
                      {index > 0 && <Separator />}
                      <PostRow post={post} variant="row" />
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="py-8">
              <Small className="text-muted-foreground">No posts in this category</Small>
              <Button
                variant="outline"
                size="sm"
                className="ml-4"
                onClick={() => setFilter("All")}
              >
                Show all posts
              </Button>
            </div>
          )}
        </PageContainer>
      </Section>
    </>
  );
}
