import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Filbert | Full-Stack Developer",
  description:
    "Portfolio of Filbert — Front-End Developer & Software Engineer based in Jakarta, Indonesia. Specializing in Next.js, React, and modern web technologies.",
  keywords: ["Filbert", "Portfolio", "Developer", "Next.js", "React", "Frontend"],
  authors: [{ name: "Filbert" }],
  openGraph: {
    title: "Filbert | Full-Stack Developer",
    description: "Front-End Developer & Software Engineer based in Jakarta, Indonesia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {/* Persistent animated grid background */}
        <div className="grid-bg" aria-hidden="true" />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
