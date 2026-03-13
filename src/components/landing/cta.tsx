import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CTA() {

  return (

    <section className="py-24 text-center">

      <div className="mx-auto max-w-3xl px-4">

        <h2 className="text-4xl font-bold">

          Start Chatting Today

        </h2>

        <p className="mt-4 text-muted-foreground">

          Join thousands of people already using Kabutar.

        </p>

        <Link href="/register">

          <Button size="lg" className="mt-6">

            Create Account

          </Button>

        </Link>

      </div>

    </section>

  )
}