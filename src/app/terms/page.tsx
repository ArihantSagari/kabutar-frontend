import PageWrapper from "@/components/landing/page-wrapper"

export default function TermsPage() {
  return (
    <PageWrapper
      title="Terms of Service"
      description="Terms and conditions for using the Kabutar messaging platform."
    >

      {/* Introduction */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Introduction
        </h2>

        <p>
          Welcome to Kabutar. By accessing or using our platform, you
          agree to comply with these Terms of Service. If you do not
          agree with these terms, please do not use the service.
        </p>

      </section>


      {/* Eligibility */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Eligibility
        </h2>

        <p>
          You must be at least 13 years old to use Kabutar. By creating
          an account, you confirm that you meet this requirement and
          that the information you provide is accurate.
        </p>

      </section>


      {/* User Accounts */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          User Accounts
        </h2>

        <p>
          When you create an account on Kabutar, you are responsible for
          maintaining the security of your account and password. You
          agree not to share your login credentials with others.
        </p>

        <p>
          Your user ID must be unique and must comply with our platform
          guidelines. We reserve the right to remove or modify user IDs
          that violate these rules.
        </p>

      </section>


      {/* Acceptable Use */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Acceptable Use
        </h2>

        <p>
          You agree to use Kabutar in a responsible and respectful
          manner. The following activities are strictly prohibited:
        </p>

        <ul className="list-disc pl-6 space-y-2">

          <li>Harassment, abuse, or harmful behavior toward others.</li>

          <li>Sharing illegal, harmful, or offensive content.</li>

          <li>Attempting to hack, disrupt, or exploit the platform.</li>

          <li>Impersonating other users or organizations.</li>

        </ul>

      </section>


      {/* Privacy */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Privacy
        </h2>

        <p>
          Your privacy is important to us. Our handling of your data is
          governed by our Privacy Policy. By using Kabutar, you agree to
          the collection and use of information as described in that
          policy.
        </p>

      </section>


      {/* Service Availability */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Service Availability
        </h2>

        <p>
          We aim to keep Kabutar available and reliable, but we do not
          guarantee uninterrupted access to the service. Maintenance,
          updates, or unforeseen technical issues may cause temporary
          interruptions.
        </p>

      </section>


      {/* Account Termination */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Account Termination
        </h2>

        <p>
          We reserve the right to suspend or terminate accounts that
          violate these Terms of Service or engage in harmful or illegal
          activities.
        </p>

      </section>


      {/* Changes */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Changes to Terms
        </h2>

        <p>
          Kabutar may update these Terms of Service from time to time.
          Continued use of the platform after changes indicates
          acceptance of the updated terms.
        </p>

      </section>


      {/* Contact */}

      <section className="space-y-3">

        <h2 className="text-xl font-semibold text-foreground">
          Contact
        </h2>

        <p>
          If you have questions about these Terms of Service, please
          contact us through our support channels.
        </p>

      </section>

    </PageWrapper>
  )
}