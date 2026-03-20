import PageWrapper from "@/components/landing/page-wrapper"

export default function AboutPage() {
  return (
    <PageWrapper
      title="About Kabutar"
      description="Kabutar is a modern messaging platform designed to help people connect instantly and build meaningful conversations."
    >

      {/* Mission */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Our Mission
        </h2>

        <p>
          Kabutar was created with a simple idea — connecting people
          across the world should be easy, fast, and meaningful. Our
          mission is to provide a platform where users can start
          conversations instantly and build genuine friendships.
        </p>

      </section>


      {/* Platform Overview */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          What Kabutar Offers
        </h2>

        <p>
          Kabutar allows users to meet new people through anonymous
          random chats and convert those conversations into long-term
          friendships. Once two users connect, they can continue
          chatting anytime through a persistent messaging system.
        </p>

      </section>


      {/* Technology */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Built With Modern Technology
        </h2>

        <p>
          Kabutar is built using modern web technologies to ensure
          real-time performance, reliability, and scalability.
          Our platform is designed to work seamlessly across
          mobile, tablet, and desktop devices.
        </p>

      </section>


      {/* Privacy */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Privacy & Safety
        </h2>

        <p>
          User privacy is a core principle of Kabutar. Random chats
          remain anonymous until users choose to add each other as
          friends. We provide tools to block or report inappropriate
          users to maintain a safe and respectful environment.
        </p>

      </section>


      {/* Vision */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Our Vision
        </h2>

        <p>
          We aim to build a modern communication platform where people
          from different cultures and backgrounds can meet, share
          ideas, and create lasting connections.
        </p>

      </section>

    </PageWrapper>
  )
}