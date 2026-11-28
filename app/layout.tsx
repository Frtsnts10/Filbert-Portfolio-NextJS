import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import SoundBridge from "@/components/ui/sound-bridge";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

// Runs before first paint so a saved light theme never flashes dark. Dark is the default;
// only an explicit saved choice overrides it. Static string, no user input involved.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://f-root.is-a.dev"),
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
    url: "https://f-root.is-a.dev",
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
    <html lang="en" suppressHydrationWarning data-theme="dark" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        <SoundBridge />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
