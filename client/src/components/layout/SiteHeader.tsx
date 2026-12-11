import * as React from "react";
import { Link, useLocation } from "wouter";

import { Button } from "@/components/ui/button";
import { MobileNavSheet } from "@/components/layout/MobileNavSheet";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NAV_ITEMS, SITE_NAME } from "@/lib/content/site";
import { useScrolled } from "@/lib/hooks/useScrolled";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [location] = useLocation();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const isActive = React.useCallback(
    (href: string) => (href === "/" ? location === "/" : location.startsWith(href)),
    [location],
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-200",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-wide items-center justify-between gap-6 px-5 md:h-20 md:px-6 lg:px-12">
        <Link
          href="/"
          aria-label={`${SITE_NAME} home`}
          className="flex shrink-0 items-center"
        >
          {/* Trimmed copy: the original PNG carries 108px of transparent
              padding on each side, which pushed the wordmark off the content
              edge. iwajoo_logo.png is left untouched. */}
          <img
            src="/iwajoo_logo-trimmed.png"
            alt=""
            className="h-8 w-auto object-contain md:h-9 dark:brightness-0 dark:invert"
            width={217}
            height={71}
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors",
                  "after:absolute after:inset-x-3 after:-bottom-px after:h-px after:origin-left after:bg-foreground after:transition-transform after:duration-200",
                  active
                    ? "font-medium text-foreground after:scale-x-100"
                    : "text-muted-foreground after:scale-x-0 hover:text-foreground hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden md:inline-flex">
            <Link href="/join">Join Community</Link>
          </Button>
          <MobileNavSheet
            open={menuOpen}
            onOpenChange={setMenuOpen}
            isActive={isActive}
          />
        </div>
      </div>
    </header>
  );
}
