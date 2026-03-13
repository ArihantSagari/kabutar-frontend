"use client"

import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

import { ModeToggle } from "./mode-toggle"

export default function Navbar() {

  const navLinks = [
    { name: "FAQ", href: "/faq" },
    { name: "Privacy", href: "/privacy" },
    { name: "Security", href: "/security" },
    { name: "Notifications", href: "/notifications" },
    { name: "About", href: "/about" },
  ]

  return (
    <header className="w-full border-b bg-background/80 backdrop-blur sticky top-0 z-50">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">

            <Image
              src="/bird.svg"
              alt="Kabutar"
              width={32}
              height={32}
            />

            <span className="text-xl font-semibold">
              Kabutar
            </span>

          </Link>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                {link.name}
              </Link>
            ))}

          </nav>


          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">

            <ModeToggle />

            <Link href="/login">
              <Button variant="ghost">
                Login
              </Button>
            </Link>

            <Link href="/register">
              <Button>
                Register
              </Button>
            </Link>

          </div>


          {/* Mobile Menu */}
          <div className="md:hidden">

            <Sheet>

              <SheetTrigger asChild>

                <Button variant="ghost" size="icon">
                  <Menu size={22} />
                </Button>

              </SheetTrigger>

              <SheetContent side="right" className="w-[300px]">

                <div className="flex flex-col gap-6 mt-6">

                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-lg"
                    >
                      {link.name}
                    </Link>
                  ))}

                  <div className="flex flex-col gap-3 pt-4">

                    <Link href="/login">
                      <Button variant="outline" className="w-full">
                        Login
                      </Button>
                    </Link>

                    <Link href="/register">
                      <Button className="w-full">
                        Register
                      </Button>
                    </Link>

                    <ModeToggle />

                  </div>

                </div>

              </SheetContent>

            </Sheet>

          </div>

        </div>

      </div>

    </header>
  )
}