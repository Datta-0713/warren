import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { WorkExplorer } from "@/components/WorkExplorer";
import { SECTORS, SERVICES, projects } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Selected projects by Morrow Architects — campuses and libraries, transit interchanges and streets, workplaces, housing, conservation and craft across India since 1994.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero line1="It’s not what we make" line2="It’s what we make possible" tone="spectrum" />
      <WorkExplorer
        projects={projects}
        services={["All", ...SERVICES]}
        sectors={["All", ...SECTORS]}
      />
    </>
  );
}
