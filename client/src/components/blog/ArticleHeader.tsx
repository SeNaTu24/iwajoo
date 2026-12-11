import { Link } from "wouter";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { H1, Meta } from "@/components/typography";
import type { Post } from "@/lib/content/types";

export function ArticleHeader({ post }: { post: Post }) {
  return (
    <header>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/blog">Blog</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{post.category}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6">
        <Badge variant="secondary">{post.category}</Badge>
      </div>

      <H1 className="mt-5 max-w-measure text-balance">{post.title}</H1>

      <div className="mt-6 border-y border-border py-4">
        <Meta className="text-muted-foreground">
          {post.author} · {post.date} · {post.readTime}
        </Meta>
      </div>
    </header>
  );
}
