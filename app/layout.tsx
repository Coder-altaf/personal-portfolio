import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Providers from "@/components/providers/Providers";

import "./globals.css";

// ==========================================
// FONTS
// ==========================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// ==========================================
// SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title: {
    default: "Portfolio | Full Stack Developer",
    template: "%s | Portfolio",
  },

  description:
    "Full Stack Developer portfolio showcasing modern web applications, technical skills, projects and professional experience.",

  keywords: [
    "Full Stack Developer",
    "Frontend Developer",
    "Software Developer",
    "Next.js Developer",
    "React Developer",
    "Web Developer",
    "Personal Portfolio",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Portfolio | Full Stack Developer",

    description:
      "Explore my projects, technical skills and professional journey.",

    type: "website",

    locale: "en_IN",
  },
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
