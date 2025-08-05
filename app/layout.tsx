import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Dr. Tina, DDS - Pediatric Dental Resident & Content Creator",
  description:
    "Inspiring the next generation of smile-makers through science, storytelling, and beautiful aesthetics. Follow @smilesofwisdom for dental insights and inspiration.",
  keywords: ["pediatric dentist", "dental resident", "content creator", "dental education", "oral health"],
  authors: [{ name: "Dr. Tina, DDS" }],
  openGraph: {
    title: "Dr. Tina, DDS - Pediatric Dental Resident & Content Creator",
    description:
      "Inspiring the next generation of smile-makers through science, storytelling, and beautiful aesthetics.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Tina, DDS - Pediatric Dental Resident & Content Creator",
    description:
      "Inspiring the next generation of smile-makers through science, storytelling, and beautiful aesthetics.",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
