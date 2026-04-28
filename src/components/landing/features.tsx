import { MessageCircle, Users, Zap } from "lucide-react"

export default function Features() {

  const features = [
    {
      icon: MessageCircle,
      title: "Real-time Messaging",
      desc: "Experience lightning-fast conversations powered by modern real-time technology."
    },
    {
      icon: Users,
      title: "Make Real Friends",
      desc: "Start anonymous chats and build meaningful friendships with people around the world."
    },
    {
      icon: Zap,
      title: "Instant Matching",
      desc: "Connect with new people instantly and start chatting without waiting."
    }
  ]

  return (
    <section className="py-24 bg-muted/30">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="max-w-2xl mx-auto text-center">

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built For Modern Conversations
          </h2>

          <p className="mt-4 text-muted-foreground text-lg">
            Kabutar is designed for fast, secure and meaningful connections.
          </p>

        </div>


        {/* Feature Cards */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {

            const Icon = feature.icon

            return (

              <div
                key={feature.title}
                className="group rounded-2xl border bg-background p-6 transition hover:shadow-lg"
              >

                {/* Icon */}

                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">

                  <Icon size={24} />

                </div>

                {/* Title */}

                <h3 className="mt-6 text-lg font-semibold">
                  {feature.title}
                </h3>

                {/* Description */}

                <p className="mt-2 text-muted-foreground">
                  {feature.desc}
                </p>

              </div>

            )
          })}

        </div>

      </div>

    </section>
  )
}