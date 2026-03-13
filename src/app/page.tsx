import Navbar from "@/components/layout/Navbar"

import Hero from "@/components/landing/hero"
import Features from "@/components/landing/features"
import HowItWorks from "@/components/landing/how-it-works"
import Security from "@/components/landing/security"
import FAQ from "@/components/landing/faq"
import CTA from "@/components/landing/cta"
import Footer from "@/components/layout/footer"

export default function Home() {

  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <Features />

        <HowItWorks />

        <Security />

        <FAQ />

        <CTA />

      </main>

      <Footer />

    </>
  )
}