import * as React from "react";

import { cn } from "@/lib/utils";

type TypographyProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
};

/**
 * Every text role in the site comes from the `.type-*` scale in index.css.
 * Never repeat font sizes inline — add a role here instead.
 */
function createTypography(role: string, defaultTag: React.ElementType) {
  const Component = ({ as: Tag = defaultTag, className, ...rest }: TypographyProps) => (
    <Tag className={cn(role, className)} {...rest} />
  );
  Component.displayName = `Typography(${role})`;
  return Component;
}

export const Display = createTypography("type-display", "h1");
export const H1 = createTypography("type-h1", "h1");
export const H2 = createTypography("type-h2", "h2");
export const H3 = createTypography("type-h3", "h3");
export const H4 = createTypography("type-h4", "h4");
export const Lead = createTypography("type-lead", "p");
export const P = createTypography("type-body", "p");
export const Small = createTypography("type-small", "p");
export const Caption = createTypography("type-caption", "span");
export const Meta = createTypography("type-meta", "span");
export const Blockquote = createTypography("type-lead", "blockquote");
export const InlineCode = createTypography("type-small", "code");

/**
 * Renders trusted, authored article HTML. The markup lives in the content
 * module — it is never user input — so innerHTML is safe here.
 */
export function ArticleBody({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn("prose prose-neutral dark:prose-invert", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
