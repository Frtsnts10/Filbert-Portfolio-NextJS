import { Metadata } from "next";
import { getSections } from "../actions";
import { SectionEditorPanel } from "@/components/dashboard/SectionEditorPanel";

export const metadata: Metadata = {
  title: "Contact Section",
};

export default async function DashboardContactPage() {
  const sections = await getSections();
  const section = sections.find((s) => s.id === "contact") ?? null;

  return <SectionEditorPanel sectionId="contact" initialSection={section} />;
}
