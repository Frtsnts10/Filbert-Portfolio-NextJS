import { Metadata } from "next";
import { getSections } from "../actions";
import { SectionEditorPanel } from "@/components/dashboard/SectionEditorPanel";

export const metadata: Metadata = {
  title: "Languages Section",
};

export default async function DashboardLanguagePage() {
  const sections = await getSections();
  const section = sections.find((s) => s.id === "language") ?? null;

  return <SectionEditorPanel sectionId="language" initialSection={section} />;
}
