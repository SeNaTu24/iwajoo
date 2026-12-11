import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { P } from "@/components/typography";
import { cn } from "@/lib/utils";

type FormSuccessProps = {
  title: string;
  description: string;
  onReset?: () => void;
  resetLabel?: string;
  className?: string;
};

export function FormSuccess({
  title,
  description,
  onReset,
  resetLabel = "Send another message",
  className,
}: FormSuccessProps) {
  return (
    <div
      role="status"
      className={cn("rounded-xl border border-border bg-card p-6", className)}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Check className="h-5 w-5" />
      </span>
      <p className="mt-4 font-display text-lg font-semibold">{title}</p>
      <P className="mt-1 text-sm text-muted-foreground">{description}</P>
      {onReset && (
        <Button variant="outline" size="sm" className="mt-5" onClick={onReset}>
          {resetLabel}
        </Button>
      )}
    </div>
  );
}
