"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type FAQItem = {
  question: string
  answer: string
}

export default function FAQ() {

  const faqs: FAQItem[] = [
    {
      question: "Is Kabutar free to use?",
      answer:
        "Yes. Kabutar offers free access to random chat and messaging. Premium features may be introduced later for advanced capabilities."
    },
    {
      question: "Is random chat anonymous?",
      answer:
        "Yes. Random chat sessions are completely anonymous. Your identity remains hidden unless you choose to add someone as a friend."
    },
    {
      question: "Can I add people as friends?",
      answer:
        "Absolutely. During a random chat you can send a friend request. Once accepted, you can chat anytime without anonymity."
    },
    {
      question: "Is my data secure?",
      answer:
        "Kabutar uses secure backend infrastructure and encrypted communication channels to protect user conversations and account data."
    },
    {
      question: "Can I block or report users?",
      answer:
        "Yes. Kabutar provides moderation tools allowing users to block, report, or leave conversations instantly."
    },
    {
      question: "Does Kabutar work on mobile devices?",
      answer:
        "Yes. Kabutar is designed as a fully responsive web application and works seamlessly across mobile, tablet, and desktop devices."
    }
  ]

  return (
    <section className="py-24">

      <div className="mx-auto max-w-5xl px-4">

        {/* Header */}

        <div className="mx-auto max-w-2xl text-center">

          <h2 className="text-4xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-muted-foreground">
            Everything you need to know about Kabutar.
            If you still have questions, feel free to contact our support team.
          </p>

        </div>

        {/* FAQ */}

        <div className="mt-14">

          <Accordion
            type="single"
            collapsible
            className="w-full"
          >

            {faqs.map((faq, index) => (

              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b"
              >

                <AccordionTrigger className="text-left text-base font-medium">

                  {faq.question}

                </AccordionTrigger>

                <AccordionContent className="text-muted-foreground">

                  {faq.answer}

                </AccordionContent>

              </AccordionItem>

            ))}

          </Accordion>

        </div>

      </div>

    </section>
  )
}