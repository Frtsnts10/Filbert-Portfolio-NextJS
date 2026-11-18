import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import SceneLoader from "@/components/three/SceneLoader";
import SoundBridge from "@/components/ui/sound-bridge";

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
  metadataBase: new URL("https://f-root.dev"), // Replace with your actual domain
  title: {
    default: "F-Root | Full-Stack Developer",
    template: "%s | F-Root",
  },
  description:
    "Portfolio of F-Root — Front-End Developer & Software Engineer based in Jakarta, Indonesia. Specializing in Next.js, React, and modern web technologies.",
  keywords: [
    "F-Root", 
    "Portfolio", 
    "Developer", 
    "Next.js", 
    "React", 
    "Frontend",
    "Full-Stack",
    "Software Engineer",
    "Jakarta"
  ],
  authors: [{ name: "F-Root" }],
  creator: "F-Root",
  openGraph: {
    title: "F-Root | Full-Stack Developer",
    description: "Front-End Developer & Software Engineer based in Jakarta, Indonesia.",
    url: "https://f-root.dev", // Replace with your actual domain
    siteName: "F-Root Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "F-Root | Full-Stack Developer",
    description: "Front-End Developer & Software Engineer based in Jakarta, Indonesia.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        <SceneLoader />
        <SoundBridge />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
