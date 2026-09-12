import { Metadata } from "next";
import { getSections } from "../actions";
import { SectionEditorPanel } from "@/components/dashboard/SectionEditorPanel";

export const metadata: Metadata = {
  title: "About Section",
};

export default async function DashboardAboutPage() {
  const sections = await getSections();
  const section = sections.find((s) => s.id === "about") ?? null;

  return <SectionEditorPanel sectionId="about" initialSection={section} />;
}
