import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";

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
  metadataBase: new URL("https://filbert-portfolio.vercel.app"), // Replace with your actual domain
  title: {
    default: "Filbert | Full-Stack Developer",
    template: "%s | Filbert",
  },
  description:
    "Portfolio of Filbert — Front-End Developer & Software Engineer based in Jakarta, Indonesia. Specializing in Next.js, React, and modern web technologies.",
  keywords: [
    "Filbert", 
    "Portfolio", 
    "Developer", 
    "Next.js", 
    "React", 
    "Frontend",
    "Full-Stack",
    "Software Engineer",
    "Jakarta"
  ],
  authors: [{ name: "Filbert" }],
  creator: "Filbert",
  openGraph: {
    title: "Filbert | Full-Stack Developer",
    description: "Front-End Developer & Software Engineer based in Jakarta, Indonesia.",
    url: "https://filbert-portfolio.vercel.app", // Replace with your actual domain
    siteName: "Filbert Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Filbert | Full-Stack Developer",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {/* Persistent animated grid background */}
        <div className="grid-bg" aria-hidden="true" />
        {children}
        <Analytics />
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            fontFamily: 'var(--font-mono)',
          },
          success: {
            iconTheme: {
              primary: '#2ed573',
              secondary: '#1a1a1a',
            },
          },
        }} />
      </body>
    </html>
  );
}
