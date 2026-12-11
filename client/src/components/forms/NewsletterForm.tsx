import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { subscribeEmail } from "@/lib/actions";
import {
  NEWSLETTER_SUCCESS_BODY,
  NEWSLETTER_SUCCESS_TITLE,
} from "@/lib/content/site";
import { cn } from "@/lib/utils";

const newsletterSchema = z.object({
  email: z
    .string()
    .min(1, "Enter your email")
    .email("Enter a valid email address"),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

type NewsletterFormProps = {
  className?: string;
  /**
   * inline = bordered field with a text button (page sections)
   * pill   = rounded white field with a circular submit (dark footer band)
   */
  variant?: "inline" | "pill";
};

export function NewsletterForm({ className, variant = "inline" }: NewsletterFormProps) {
  const [submitted, setSubmitted] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);
  const isPill = variant === "pill";

  const form = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    mode: "onBlur",
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: NewsletterValues) => {
    setIsPending(true);
    setFormError(null);
    const result = await subscribeEmail(values.email);
    setIsPending(false);

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    if (isPill) {
      return (
        <p role="status" className={cn("text-sm", className)}>
          <span className="font-medium text-footer-foreground">
            {NEWSLETTER_SUCCESS_TITLE}
          </span>{" "}
          <span className="text-footer-muted">{NEWSLETTER_SUCCESS_BODY}</span>
        </p>
      );
    }

    return (
      <FormSuccess
        title={NEWSLETTER_SUCCESS_TITLE}
        description={NEWSLETTER_SUCCESS_BODY}
        className={className}
      />
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className={cn(isPill ? "w-full" : "w-full max-w-md", className)}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">Email</FormLabel>

              {isPill ? (
                <div className="relative">
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      className="h-11 rounded-full border-transparent bg-background pl-5 pr-14 text-foreground placeholder:text-muted-foreground"
                    />
                  </FormControl>
                  {/* no-default-hover-elevate is required: the elevation utility
                      sets position: relative and would override absolute. */}
                  <Button
                    type="submit"
                    size="icon"
                    disabled={isPending}
                    aria-label="Subscribe"
                    className="absolute right-1.5 top-1.5 h-8 w-8 rounded-full no-default-hover-elevate no-default-active-elevate"
                  >
                    {isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      className="h-11 flex-1"
                    />
                  </FormControl>
                  <Button type="submit" className="h-11 shrink-0" disabled={isPending}>
                    {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Subscribe
                  </Button>
                </div>
              )}

              <FormMessage className={isPill ? "text-destructive" : undefined} />
            </FormItem>
          )}
        />

        {formError && (
          <p role="alert" className="mt-3 text-sm font-medium text-destructive">
            {formError}
          </p>
        )}
      </form>
    </Form>
  );
}
