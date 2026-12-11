import {
  SiInstagram,
  SiLinkedin,
  SiSubstack,
  SiTiktok,
  SiX,
} from "react-icons/si";

import { PageIntro } from "@/components/layout/PageIntro";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { JoinExternalAction } from "@/components/join/JoinExternalAction";
import { ContactForm } from "@/components/forms/ContactForm";
import { Separator } from "@/components/ui/separator";
import { H2, Meta, Small } from "@/components/typography";
import { CONTACT_EMAIL } from "@/lib/constants";
import { JOIN_BODY, JOIN_HEADING, SOCIAL_LINKS } from "@/lib/content/site";
import type { SocialIconKey } from "@/lib/content/types";

const socialIcons: Record<SocialIconKey, React.ComponentType<{ className?: string }>> = {
  x: SiX,
  linkedin: SiLinkedin,
  tiktok: SiTiktok,
  instagram: SiInstagram,
  substack: SiSubstack,
};

export default function Join() {
  return (
    <>
      <PageIntro title={JOIN_HEADING} lead={JOIN_BODY} />

      <Section tier="standard">
        <PageContainer>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <JoinExternalAction />

              <Separator className="my-10" />

              <div>
                <Meta className="text-muted-foreground">Email</Meta>
                <div className="mt-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-base text-foreground underline-offset-4 hover:text-primary hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="mt-10">
                <Meta className="text-muted-foreground">Follow Us</Meta>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = socialIcons[social.icon];
                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Icon className="h-4 w-4" />
                          {social.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div>
              <H2>Contact iwájóó</H2>
              <Small className="mt-2 text-muted-foreground">
                Send a message and we will reply by email.
              </Small>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}
