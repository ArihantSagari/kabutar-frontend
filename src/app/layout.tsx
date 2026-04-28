import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import { SocketProvider } from "@/lib/socket/socketContext"
import LayoutWrapper from "@/components/layout/LayoutWrapper"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

/* =================================================
PAGE METADATA
================================================= */

export const metadata: Metadata = {
  title: {
    default: "Kabutar",
    template: "%s | Kabutar",
  },
  description:
    "Kabutar is a modern real-time messaging platform to meet new people and chat instantly.",
}


/* =================================================
VIEWPORT SETTINGS
================================================= */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}


/* =================================================
ROOT LAYOUT
================================================= */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (

    <html lang="en" suppressHydrationWarning>

      <body
        className={`${inter.className} min-h-screen flex flex-col bg-background text-foreground antialiased`}
      >

        {/* Global WebSocket Connection */}

        <SocketProvider>

          {/* Global App Layout */}

          <LayoutWrapper>

            {children}

          </LayoutWrapper>

        </SocketProvider>

      </body>

    </html>

  )
}