import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Neon Flow",
  description: "Interactive 3D Tubes Background with Three.js & Framer Motion",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  )
}
