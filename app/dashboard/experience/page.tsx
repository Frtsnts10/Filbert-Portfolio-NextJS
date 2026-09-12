import { Metadata } from "next";
import { getSections } from "../actions";
import { SectionEditorPanel } from "@/components/dashboard/SectionEditorPanel";

export const metadata: Metadata = {
  title: "Experience Section",
};

export default async function DashboardExperiencePage() {
  const sections = await getSections();
  const section = sections.find((s) => s.id === "experience") ?? null;

  return <SectionEditorPanel sectionId="experience" initialSection={section} />;
}
