import { Link } from "wouter";
import {
  SiInstagram,
  SiLinkedin,
  SiSubstack,
  SiTiktok,
  SiX,
} from "react-icons/si";

import type { SocialIconKey } from "@/lib/content/types";
import {
  FOOTER_TAGLINE,
  NAV_ITEMS,
  NEWSLETTER_BODY,
  SITE_NAME,
  SOCIAL_LINKS,
} from "@/lib/content/site";
import { CONTACT_EMAIL } from "@/lib/constants";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Meta, Small } from "@/components/typography";

const socialIcons: Record<SocialIconKey, React.ComponentType<{ className?: string }>> = {
  x: SiX,
  linkedin: SiLinkedin,
  tiktok: SiTiktok,
  instagram: SiInstagram,
  substack: SiSubstack,
};

const INVOLVED_LINKS = [
  { label: "Join Community", href: "/join" },
  { label: "Volunteer roles", href: "/programs" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

/**
 * Dark closing band.
 *
 * Two columns on small screens: the identity block and the newsletter span the
 * full width, Company holds the first column, and Get involved and Legal share
 * the second as a stack. Without that stack the three link groups would leave
 * an empty cell beside Legal. At lg the wrapper becomes display:contents, so
 * its two groups return to the parent grid as their own columns and the footer
 * opens out into five: identity, Company, Get involved, Legal, newsletter.
 *
 * No destination appears twice, and this is the only newsletter signup on the
 * site.
 */
export function SiteFooter() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto w-full max-w-wide px-5 pb-8 pt-14 md:px-6 md:pt-20 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-[1.35fr_0.85fr_0.85fr_0.7fr_1.4fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <img
              src="/iwajoo_logo-trimmed.png"
              alt={SITE_NAME}
              className="h-8 w-auto object-contain brightness-0 invert"
              width={217}
              height={71}
            />
            <Small className="mt-5 max-w-[28ch] text-footer-muted">
              {FOOTER_TAGLINE}
            </Small>

            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-footer-border text-footer-muted transition-colors hover:border-footer-foreground/40 hover:text-footer-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Company">
            <Meta className="text-footer-foreground">Company</Meta>
            <ul className="mt-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-footer-muted transition-colors hover:text-footer-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Stacked on small screens, separate grid columns from lg up. */}
          <div className="grid gap-8 lg:contents">
            <nav aria-label="Get involved">
              <Meta className="text-footer-foreground">Get involved</Meta>
              <ul className="mt-4 space-y-3">
                {INVOLVED_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-footer-muted transition-colors hover:text-footer-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm text-footer-muted transition-colors hover:text-footer-foreground"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Legal">
              <Meta className="text-footer-foreground">Legal</Meta>
              <ul className="mt-4 space-y-3">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-footer-muted transition-colors hover:text-footer-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <Meta className="text-footer-foreground">Stay Informed</Meta>
            <Small className="mt-3 max-w-[34ch] text-footer-muted">
              {NEWSLETTER_BODY}
            </Small>
            <NewsletterForm variant="pill" className="mt-5" />
          </div>
        </div>

        <div className="mt-14 border-t border-footer-border pt-6">
          <Small className="text-footer-muted">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </Small>
        </div>
      </div>
    </footer>
  );
}
