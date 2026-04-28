import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background Gradient */}

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:py-24 lg:py-28 sm:px-6 lg:px-8">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}

          <div className="max-w-xl">

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">

              Meet People Instantly.

              <span className="block text-primary">
                Chat Without Limits
              </span>

            </h1>

            <p className="mt-6 text-lg text-muted-foreground">

              Kabutar lets you connect with strangers, make friends,
              and enjoy real-time conversations with a fast and secure
              messaging experience.

            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-col sm:flex-row gap-4">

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

            {/* Social Proof */}

            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">

              <span>Trusted by early users</span>

             
            </div>

          </div>


          {/* RIGHT SIDE PREVIEW */}

          <div className="relative flex justify-center lg:justify-end">

            <div className="relative w-full max-w-2xl">

              {/* Floating effect container */}

              <div className="animate-[float_6s_ease-in-out_infinite]">

                <Image
                  src="/chat-preview.png"
                  alt="Kabutar chat interface"
                  width={1100}
                  height={700}
                  priority
                  className="rounded-2xl border shadow-2xl"
                />

              </div>

            </div>

          </div>

        </div>


        {/* Feature Highlights */}

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl border p-6 bg-background">

            <h3 className="font-semibold">
              Instant Random Chat
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Connect instantly with new people and start conversations
              in seconds.
            </p>

          </div>

          <div className="rounded-xl border p-6 bg-background">

            <h3 className="font-semibold">
              Make Real Friends
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Turn anonymous chats into long-term friendships with a
              simple friend request.
            </p>

          </div>

          <div className="rounded-xl border p-6 bg-background">

            <h3 className="font-semibold">
              Fast Real-Time Messaging
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Powered by modern real-time technology for smooth and
              instant conversations.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}