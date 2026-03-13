import { MessageCircle, Users, Zap } from "lucide-react"

export default function Features() {

  const features = [

    {
      icon: MessageCircle,
      title: "Real-time Messaging",
      desc: "Lightning fast chat powered by WebSocket technology."
    },

    {
      icon: Users,
      title: "Make Friends",
      desc: "Meet strangers and convert chats into lasting friendships."
    },

    {
      icon: Zap,
      title: "Instant Matching",
      desc: "Start chatting with someone new instantly."
    }

  ]

  return (

    <section className="py-24 bg-muted/40">

      <div className="mx-auto max-w-7xl px-4">

        <h2 className="text-3xl font-bold text-center">

          Built For Modern Conversations

        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="p-6 border rounded-xl bg-background"
            >

              <feature.icon className="text-primary" size={28} />

              <h3 className="font-semibold mt-4">

                {feature.title}

              </h3>

              <p className="text-muted-foreground mt-2">

                {feature.desc}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}