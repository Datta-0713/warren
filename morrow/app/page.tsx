import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "@/lib/meta";
import { site } from "@/lib/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Morrow Architects — With ease, with everyone",
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
