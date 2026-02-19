import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: {
    default: "THORNE | Functional Strength & Longevity for Professionals",
    template: "%s | THORNE",
  },
  description:
    "The 12-Week Blueprint by Marcus 'The Mechanic' Thorne. High-density training, biomechanics, and performance nutrition engineered for busy professionals.",
  keywords: [
    "functional strength",
    "fitness for professionals",
    "12 week workout plan",
    "biomechanics training",
    "executive fitness",
    "Marcus Thorne",
    "longevity training",
  ],
  authors: [{ name: "Marcus Thorne" }],
  openGraph: {
    title: "THORNE | Functional Strength & Longevity for Professionals",
    description:
      "The 12-Week Blueprint: High-density training, biomechanics, and performance nutrition. Built for the 45-minute window.",
    type: "website",
    siteName: "THORNE",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "THORNE | Functional Strength & Longevity",
    description:
      "The 12-Week Blueprint by Marcus 'The Mechanic' Thorne. Engineered for busy professionals.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
