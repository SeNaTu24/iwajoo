import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Caption, H2, P } from "@/components/typography";
import { JOIN_FORM_URL } from "@/lib/constants";
import { PROGRAMS_INTRO } from "@/lib/content/site";

/**
 * The only place that explains where the external application goes, so no other
 * button on the site needs to carry that caveat.
 */
export function JoinExternalAction() {
  return (
    <div>
      <H2>Volunteer with us</H2>
      <P className="mt-4 max-w-measure-narrow text-muted-foreground">{PROGRAMS_INTRO}</P>
      <Button asChild size="lg" className="mt-7">
        <a href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer">
          Apply to volunteer
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </Button>
      <Caption className="mt-3 block text-muted-foreground">
        Opens the Google Form in a new tab
      </Caption>
    </div>
  );
}
