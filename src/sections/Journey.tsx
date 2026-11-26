import { Education } from "@/sections/Education";
import { Achievements } from "@/sections/Achievements";

/** The journey: formal study first, then the marks that came out of it. */
export function Journey() {
  return (
    <section aria-label="Journey">
      <Education />
      <Achievements />
    </section>
  );
}
