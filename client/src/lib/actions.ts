import type { ContactInput, SubmitResult } from "@/lib/content/types";

/**
 * The only place this site talks to the outside world for form submissions.
 * Nothing is connected yet — replace the bodies below with a provider call
 * (Mailchimp, ConvertKit, Formspree) and every form on the site starts sending.
 */

const SIMULATED_NETWORK_DELAY_MS = 600;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function subscribeEmail(email: string): Promise<SubmitResult> {
  if (!email.includes("@")) {
    return { ok: false, message: "Enter a valid email address" };
  }

  // TODO(provider): POST to the newsletter provider here.
  await delay(SIMULATED_NETWORK_DELAY_MS);
  return { ok: true };
}

export async function sendContactMessage(input: ContactInput): Promise<SubmitResult> {
  if (!input.email.includes("@") || input.message.trim().length < 10) {
    return { ok: false, message: "Check the highlighted fields and try again." };
  }

  // TODO(provider): POST to the contact provider here.
  await delay(SIMULATED_NETWORK_DELAY_MS);
  return { ok: true };
}
