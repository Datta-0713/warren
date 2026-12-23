import type { Metadata } from "next";
import { DISCIPLINES, POSITION_GROUPS, people } from "@/lib/data/people";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/PageHero";
import { PeopleDirectory } from "@/components/PeopleDirectory";
import styles from "./people.module.css";

export const metadata: Metadata = pageMetadata({
  title: "People",
  description:
    "The architects, urbanists, researchers, interior designers and makers of Morrow Architects — 120+ colleagues across Bengaluru and Hyderabad, including 38 profiled here.",
  path: "/people",
});

export default function PeoplePage() {
  return (
    <>
      <PageHero line1="Collective experience" line2="People make the place" tone="teal" />

      <section className={`wrap ${styles.intro}`} aria-label="Our people">
        <div>
          <p className={styles.lead}>
            Thirty-eight of our {people.length > 0 ? "120+" : "120+"} colleagues across two studios. Architects and
            urbanists, yes &mdash; and also a stone carver turned craft lead, a building physicist, a transit planner, a
            librarian-at-heart who runs our libraries.
          </p>
        </div>
        <p className={styles.note}>
          Portraits are shown as monogram tiles rather than photographs: a small choice about privacy, and a reminder
          that a practice should be judged by what its people build together.
        </p>
      </section>

      <PeopleDirectory
        people={people}
        studios={["All", "Bengaluru", "Hyderabad"]}
        groups={["All", ...POSITION_GROUPS]}
        disciplines={["All", ...DISCIPLINES]}
      />
    </>
  );
}
