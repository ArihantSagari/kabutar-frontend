import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background Gradient */}

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background" />

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">

          Start Chatting Today

        </h2>

        <p className="mt-4 text-lg text-muted-foreground">

          Join thousands of users already connecting and building
          friendships on Kabutar.

        </p>

        {/* CTA Buttons */}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link href="/register">

            <Button size="lg" className="w-full sm:w-auto">
              Create Account
            </Button>

          </Link>

          <Link href="/login">

            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Login
            </Button>

          </Link>

        </div>

      </div>

    </section>
  )
}