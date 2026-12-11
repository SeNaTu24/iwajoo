import { PageIntro } from "@/components/layout/PageIntro";
import { AboutStatement } from "@/components/about/AboutStatement";
import { AboutPillars } from "@/components/about/AboutPillars";
import { ABOUT_INTRO, SITE_NAME } from "@/lib/content/site";

export default function About() {
  return (
    <>
      <PageIntro title={`About ${SITE_NAME}`} lead={ABOUT_INTRO} />
      <AboutStatement />
      <AboutPillars />
    </>
  );
}
