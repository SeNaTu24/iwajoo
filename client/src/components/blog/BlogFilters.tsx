import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { PostCategoryFilter } from "@/lib/content/types";
import { POST_CATEGORIES } from "@/lib/content/posts";

type BlogFiltersProps = {
  value: PostCategoryFilter;
  onChange: (value: PostCategoryFilter) => void;
};

export function BlogFilters({ value, onChange }: BlogFiltersProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(next) => {
        if (next) onChange(next as PostCategoryFilter);
      }}
      aria-label="Filter posts by category"
      className="flex-wrap justify-start gap-2"
    >
      {POST_CATEGORIES.map((category) => (
        <ToggleGroupItem
          key={category}
          value={category}
          variant="outline"
          className="h-9 px-4 text-sm data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          {category}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
