import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dialogue Student Association @ UH",
  description:
    "Building bridges through dialogue at the University of Houston. Join our student-led community for conversations, service projects, and leadership development.",
  keywords: [
    "University of Houston",
    "student organization",
    "dialogue",
    "community service",
    "leadership",
  ],
  openGraph: {
    title: "Dialogue Student Association @ UH",
    description:
      "Building bridges through dialogue at the University of Houston",
    type: "website",
    siteName: "Dialogue Student Association @ UH",
    images: ["/web-app-manifest-512x512.png"], // share image
  },
  twitter: {
    card: "summary_large_image",
    title: "Dialogue Student Association @ UH",
    description:
      "Building bridges through dialogue at the University of Houston",
    images: ["/web-app-manifest-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" }, // iPhone/iPad
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Navigation />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
