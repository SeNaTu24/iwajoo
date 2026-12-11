import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { sendContactMessage } from "@/lib/actions";
import { CONTACT_SUCCESS_BODY, CONTACT_SUCCESS_TITLE } from "@/lib/content/site";
import type { ContactInput } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(1, "Enter your name"),
  email: z
    .string()
    .min(1, "Enter your email")
    .email("Enter a valid email address"),
  message: z.string().min(10, "Enter a message (at least 10 characters)"),
});

export function ContactForm({ className }: { className?: string }) {
  const [submitted, setSubmitted] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (values: ContactInput) => {
    setIsPending(true);
    setFormError(null);
    const result = await sendContactMessage(values);
    setIsPending(false);

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    setSubmitted(true);
    form.reset();
  };

  if (submitted) {
    return (
      <FormSuccess
        title={CONTACT_SUCCESS_TITLE}
        description={CONTACT_SUCCESS_BODY}
        onReset={() => setSubmitted(false)}
        className={className}
      />
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className={cn("space-y-5", className)}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} autoComplete="name" placeholder="Your name" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={6}
                  placeholder="How can we help?"
                  className="resize-y"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {formError && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" disabled={isPending}>
          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          Send message
        </Button>
      </form>
    </Form>
  );
}
