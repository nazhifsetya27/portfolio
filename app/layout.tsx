import type { Metadata } from "next"
import { site } from "@/content/data"
import "./globals.css"

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
