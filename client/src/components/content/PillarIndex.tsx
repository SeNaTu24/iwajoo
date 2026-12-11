import type { Pillar } from "@/lib/content/types";
import { useHashScroll } from "@/lib/hooks/useHashScroll";
import { cn } from "@/lib/utils";

type PillarIndexProps = {
  items: Pillar[];
  activeId: string | null;
  /** rail = vertical sticky list (desktop), bar = horizontal scroll row (mobile) */
  variant: "rail" | "bar";
  label?: string;
};

export function PillarIndex({ items, activeId, variant, label }: PillarIndexProps) {
  const { scrollToSection } = useHashScroll();

  const itemClass = (isActive: boolean) =>
    cn(
      "text-left transition-colors",
      variant === "rail"
        ? "flex min-h-[52px] w-full items-center rounded-md px-3"
        : "flex min-h-[44px] items-center whitespace-nowrap rounded-md px-3 text-sm",
      isActive
        ? "bg-accent font-semibold text-accent-foreground"
        : "text-muted-foreground hover:bg-muted hover:text-foreground",
    );

  return (
    <nav aria-label={label ?? "Sections"}>
      <ul
        className={
          variant === "rail"
            ? "space-y-1"
            : "no-scrollbar flex gap-1 overflow-x-auto pb-1"
        }
      >
        {items.map((item) => (
          <li key={item.id} className={variant === "bar" ? "shrink-0" : undefined}>
            <button
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-current={activeId === item.id ? "true" : undefined}
              className={itemClass(activeId === item.id)}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
