import type { Metadata } from "next";
import BentoPage from "@/components/bento/BentoPage";

export const metadata: Metadata = {
  title: "F-Root | Full-Stack Web & Mobile Developer",
  description: "Personal tech portfolio of F-Root: a Full-Stack Web & Mobile Developer based in Jakarta, Indonesia.",
};

export default function Home() {
  return <BentoPage />;
}
