import { Link } from "wouter";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { NAV_ITEMS, SITE_NAME } from "@/lib/content/site";
import { cn } from "@/lib/utils";

type MobileNavSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isActive: (href: string) => boolean;
};

export function MobileNavSheet({ open, onOpenChange, isActive }: MobileNavSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
          aria-controls="mobile-navigation"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" id="mobile-navigation" className="w-[18rem] p-0">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-display text-lg">{SITE_NAME}</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-3 py-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => onOpenChange(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex min-h-[52px] items-center rounded-md px-3 text-base transition-colors hover:bg-muted",
                isActive(item.href)
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pb-6">
          <Button asChild className="w-full">
            <Link href="/join" onClick={() => onOpenChange(false)}>
              Join Community
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
