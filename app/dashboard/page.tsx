import { Metadata } from "next";
import { getProjects, getSections } from "./actions";
import { OverviewPanel } from "@/components/dashboard/OverviewPanel";

export const metadata: Metadata = {
  // absolute avoids the root layout's "%s | F-Root" template, since a layout's
  // own title.template does not apply to its co-located page.tsx.
  title: { absolute: "Overview | Dashboard" },
};

export default async function DashboardOverviewPage() {
  const [projects, sections] = await Promise.all([getProjects(), getSections()]);

  return <OverviewPanel initialProjects={projects} initialSections={sections} />;
}
