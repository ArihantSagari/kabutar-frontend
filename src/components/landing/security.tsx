import { ShieldCheck, Lock, EyeOff } from "lucide-react"

export default function Security() {

  const securityFeatures = [
    {
      icon: ShieldCheck,
      title: "Secure Infrastructure",
      desc: "Kabutar is built using modern backend technologies designed to keep your data safe."
    },
    {
      icon: Lock,
      title: "Encrypted Communication",
      desc: "Messages are transmitted through secure encrypted channels to protect conversations."
    },
    {
      icon: EyeOff,
      title: "Privacy First",
      desc: "Your identity remains private during random chats unless you choose to add someone as a friend."
    }
  ]

  return (

    <section className="py-24 bg-muted/30">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}

        <div className="max-w-2xl mx-auto text-center">

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Secure And Private
          </h2>

          <p className="mt-4 text-muted-foreground text-lg">
            Kabutar is designed with modern security practices to keep your
            conversations safe and your identity protected.
          </p>

        </div>

        {/* Security Features */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {securityFeatures.map((feature) => {

            const Icon = feature.icon

            return (

              <div
                key={feature.title}
                className="rounded-2xl border bg-background p-6 transition hover:shadow-lg"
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