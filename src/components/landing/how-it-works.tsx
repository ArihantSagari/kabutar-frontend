export default function HowItWorks() {

  const steps = [
    {
      title: "Create Your Account",
      desc: "Sign up quickly and create your Kabutar profile to start connecting."
    },
    {
      title: "Start Random Chat",
      desc: "Get instantly matched with someone new and begin chatting."
    },
    {
      title: "Add Friends",
      desc: "If you like someone, send a friend request to stay connected."
    },
    {
      title: "Chat Anytime",
      desc: "Continue conversations with your friends anytime you want."
    }
  ]

  return (
    <section className="py-24">

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}

        <div className="text-center max-w-2xl mx-auto">

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How Kabutar Works
          </h2>

          <p className="mt-4 text-muted-foreground text-lg">
            Getting started takes just a few seconds.
          </p>

        </div>


        {/* Steps */}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => (

            <div
              key={step.title}
              className="relative rounded-2xl border bg-background p-6 text-center transition hover:shadow-lg"
            >

              {/* Step Number */}

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">

                {index + 1}

              </div>

              {/* Step Title */}

              <h3 className="mt-6 font-semibold text-lg">

                {step.title}

              </h3>

              {/* Step Description */}

              <p className="mt-2 text-muted-foreground text-sm">

                {step.desc}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}