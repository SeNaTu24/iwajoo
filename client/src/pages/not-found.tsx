import { Link } from "wouter";

import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { H1, P } from "@/components/typography";

export default function NotFound() {
  return (
    <Section tier="act" className="pt-24 md:pt-32">
      <PageContainer>
        <H1>404 Page Not Found</H1>
        <P className="mt-4 max-w-measure text-muted-foreground">
          That page does not exist. These sections do:
        </P>
        <ul className="mt-8 grid gap-x-12 sm:grid-cols-3">
          {[
            { label: "Home", href: "/" },
            { label: "Programs", href: "/programs" },
            { label: "Blog", href: "/blog" },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex min-h-[52px] items-center border-b border-border text-base transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </PageContainer>
    </Section>
  );
}
