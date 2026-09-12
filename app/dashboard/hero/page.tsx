import { Metadata } from "next";
import { getSections } from "../actions";
import { SectionEditorPanel } from "@/components/dashboard/SectionEditorPanel";

export const metadata: Metadata = {
  title: "Hero Section",
};

export default async function DashboardHeroPage() {
  const sections = await getSections();
  const section = sections.find((s) => s.id === "hero") ?? null;

  return <SectionEditorPanel sectionId="hero" initialSection={section} />;
}
