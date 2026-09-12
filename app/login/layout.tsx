import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to manage your portfolio.",
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
