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
  generator: "v0.app",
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
    images: ["/dsalogo.png"], 
  },
  twitter: {
    card: "summary_large_image",
    title: "Dialogue Student Association @ UH",
    description:
      "Building bridges through dialogue at the University of Houston",
    images: ["/dsalogo.png"], 
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/dsalogo.png", 
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
