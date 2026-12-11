import { HomePurpose } from "@/components/home/HomePurpose";
import { HomePillars } from "@/components/home/HomePillars";
import { HomeStage } from "@/components/home/HomeStage";
import { HomeParticipation } from "@/components/home/HomeParticipation";

/**
 * Page rhythm, by surface:
 *
 *   hero        light ground
 *   pillars     light ground + one raised reading surface
 *   stage       a single dark act carrying the recording and the writing
 *   volunteer   light ground, plain directory
 *   footer      dark close
 *
 * The tonal change is an act break, not zebra striping — it happens twice on the
 * whole page and both times it means "here is the evidence".
 */
export default function Home() {
  return (
    <>
      <HomePurpose />
      <HomePillars />
      <HomeStage />
      <HomeParticipation />
    </>
  );
}
