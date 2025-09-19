import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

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
    description: "Building bridges through dialogue at the University of Houston",
    type: "website",
    siteName: "Dialogue Student Association @ UH",
    images: ["/web-app-manifest-512x512.png"], // crisp share image
  },
  twitter: {
    card: "summary_large_image",
    title: "Dialogue Student Association @ UH",
    description: "Building bridges through dialogue at the University of Houston",
    images: ["/web-app-manifest-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },                         // Google Search + legacy
      { url: "/favicon.svg", type: "image/svg+xml" },  // sharp in modern browsers
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
