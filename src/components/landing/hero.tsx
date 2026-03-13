import Link from "next/link"
import Image from "next/image"

import { Button } from "@/components/ui/button"

export default function Hero() {

  return (
    <section className="py-24">

      <div className="mx-auto max-w-7xl px-4">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <h1 className="text-5xl font-bold leading-tight">

              Meet People Instantly.
              <span className="text-primary">
                Chat Without Limits.
              </span>

            </h1>

            <p className="mt-6 text-muted-foreground text-lg max-w-xl">

              Kabutar lets you connect with strangers, make friends,
              and chat in real time with a fast and secure messaging platform.

            </p>

            <div className="flex gap-4 mt-8">

              <Link href="/register">

                <Button size="lg">

                  Start Chatting

                </Button>

              </Link>

              <Link href="/about">

                <Button variant="outline" size="lg">

                  Learn More

                </Button>

              </Link>

            </div>

          </div>


          <div className="relative">

            <Image
              src="/chat-preview.png"
              alt="Kabutar Chat"
              width={900}
              height={600}
              className="rounded-xl border"
            />

          </div>

        </div>

      </div>

    </section>
  )
}