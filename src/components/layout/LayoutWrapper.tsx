"use client"

import { usePathname } from "next/navigation"
import Footer from "./Footer"
import Navbar from "./Navbar"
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