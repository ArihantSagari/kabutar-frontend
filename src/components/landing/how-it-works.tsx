export default function HowItWorks() {

  const steps = [

    "Create your account",
    "Start random chat",
    "Add friends you like",
    "Chat anytime"

  ]

  return (

    <section className="py-24">

      <div className="mx-auto max-w-5xl px-4 text-center">

        <h2 className="text-3xl font-bold">

          How Kabutar Works

        </h2>

        <div className="grid md:grid-cols-4 gap-6 mt-12">

          {steps.map((step, index) => (

            <div
              key={step}
              className="p-6 border rounded-xl"
            >

              <div className="text-primary font-bold text-xl">

                {index + 1}

              </div>

              <p className="mt-3">

                {step}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}