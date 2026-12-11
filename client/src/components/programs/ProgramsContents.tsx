import { Meta } from "@/components/typography";
import { PROGRAMS } from "@/lib/content/programs";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { useHashScroll } from "@/lib/hooks/useHashScroll";
import { cn } from "@/lib/utils";

export function ProgramsContents() {
  const activeId = useActiveSection(PROGRAMS.map((role) => role.slug));
  const { scrollToSection } = useHashScroll();

  return (
    <nav aria-label="Volunteer roles">
      <Meta className="text-muted-foreground">Contents</Meta>
      <ul className="mt-4 space-y-1">
        {PROGRAMS.map((role) => (
          <li key={role.slug}>
            <button
              type="button"
              onClick={() => scrollToSection(role.slug)}
              aria-current={activeId === role.slug ? "true" : undefined}
              className={cn(
                "flex min-h-[52px] w-full items-center rounded-md px-3 text-left text-sm transition-colors",
                activeId === role.slug
                  ? "bg-accent font-semibold text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {role.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
