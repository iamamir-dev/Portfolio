import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Geist_Mono, Hanken_Grotesk } from "next/font/google"
import { Providers } from "@/components/providers"
import { profile, siteUrl } from "@/lib/content/profile"
import "./globals.css"

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false })

const title = `${profile.name} | ${profile.title}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.description,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  keywords: ["MERN stack developer", "React", "Next.js", "Node.js", "MongoDB", "AI-native developer", "Lahore", profile.name],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: profile.description,
    siteName: profile.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: profile.description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0C0C0D" },
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
