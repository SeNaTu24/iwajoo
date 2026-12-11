import { HomeRecordingFeature } from "@/components/home/HomeRecordingFeature";
import { HomeWriting } from "@/components/home/HomeWriting";

/**
 * The one deliberate tonal change on the page.
 *
 * The recording and the writing are separate sections for semantics and
 * navigation, but they share a single dark stage so the page reads
 * light → card → dark stage → light → footer instead of one flat sheet.
 *
 * The scoped custom properties re-point the token layer for every descendant,
 * so child components keep using text-foreground, text-muted-foreground and
 * border-border and simply inherit the stage palette. No per-component tone
 * props, and dark mode still works because the stage has its own dark values.
 */
export function HomeStage() {
  return (
    <div
      className="bg-stage text-stage-foreground [--background:var(--stage)] [--foreground:var(--stage-foreground)] [--muted-foreground:var(--stage-muted)] [--border:var(--stage-border)] [--primary:var(--stage-primary)] [--ring:var(--stage-primary)]"
    >
      <HomeRecordingFeature />
      <HomeWriting />
    </div>
  );
}
