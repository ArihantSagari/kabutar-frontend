"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet"

import { ModeToggle } from "./mode-toggle"

const navLinks = [
  { name: "FAQ", href: "/faq" },
  { name: "Privacy", href: "/privacy" },
  { name: "Security", href: "/security" },
  { name: "Notifications", href: "/notifications" },
  { name: "About", href: "/about" },
]

export default function Navbar() {

  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-2 font-semibold"
        >
          <Image
            src="/bird.svg"
            alt="Kabutar"
            width={34}
            height={34}
            priority
          />

          <span className="text-lg tracking-tight text-primary">
            Kabutar
          </span>
        </Link>


        {/* Desktop Navigation */}

        <nav className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => {

            const active = pathname === link.href

            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium transition-colors"
              >

                <span
                  className={
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }
                >
                  {link.name}
                </span>

                {active && (
                  <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-primary rounded-full" />
                )}

              </Link>
            )
          })}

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
            <Button className="bg-primary hover:bg-primary/90">
              Register
            </Button>
          </Link>

        </div>


        {/* Mobile Menu */}

        <div className="md:hidden">

          <Sheet>

            <SheetTrigger asChild>

              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>

            </SheetTrigger>


            {/* Full Screen Mobile Menu */}

            <SheetContent
              side="right"
              className="w-screen h-screen max-w-none p-6"
            >

              <SheetTitle className="sr-only">
                Navigation Menu
              </SheetTitle>

              <div className="flex flex-col h-full">


                {/* Mobile Header */}

                <div className="flex items-center justify-between mb-10">

                  <div className="flex items-center gap-2">

                    <Image
                      src="/bird.svg"
                      alt="Kabutar"
                      width={30}
                      height={30}
                    />

                    <span className="text-lg font-semibold text-primary">
                      Kabutar
                    </span>

                  </div>

                  <SheetClose asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetClose>

                </div>


                {/* Navigation Links */}

                <nav className="flex flex-col gap-7 text-lg">

                  {navLinks.map((link) => {

                    const active = pathname === link.href

                    return (
                      <SheetClose asChild key={link.name}>

                        <Link
                          href={link.href}
                          className={`transition
                          ${
                            active
                              ? "text-primary font-semibold"
                              : "text-muted-foreground hover:text-primary"
                          }`}
                        >
                          {link.name}
                        </Link>

                      </SheetClose>
                    )
                  })}

                </nav>


                {/* Spacer */}

                <div className="flex-1" />


                {/* Bottom Actions */}

                <div className="flex flex-col gap-3">

                  <SheetClose asChild>

                    <Link href="/login">
                      <Button variant="outline" className="w-full">
                        Login
                      </Button>
                    </Link>

                  </SheetClose>

                  <SheetClose asChild>

                    <Link href="/register">
                      <Button className="w-full bg-primary hover:bg-primary/90">
                        Register
                      </Button>
                    </Link>

                  </SheetClose>

                  <ModeToggle />

                </div>

              </div>

            </SheetContent>

          </Sheet>

        </div>

      </div>

    </header>
  )
}