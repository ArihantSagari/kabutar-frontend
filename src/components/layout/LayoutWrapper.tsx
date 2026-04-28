"use client"

import { usePathname } from "next/navigation"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {

  const pathname = usePathname()

  const hideLayout =
    pathname.startsWith("/chat")

  if (hideLayout) {
    return <>{children}</>
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full">
        {children}
      </main>

      <Footer />
    </>
  )
}