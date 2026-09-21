import { Metadata } from "next";
import { getSections } from "../actions";
import { ProgressPanel } from "@/components/dashboard/ProgressPanel";

export const metadata: Metadata = {
  title: "Progress Section",
};

export default async function DashboardProgressPage() {
  const sections = await getSections();
  const section = sections.find((s) => s.id === "progress") ?? null;

  return <ProgressPanel initialSection={section} />;
}
