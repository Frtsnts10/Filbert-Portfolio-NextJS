import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage portfolio visibility and preferences.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
