import PageWrapper from "@/components/landing/page-wrapper"

export default function PrivacyPage() {
  return (
    <PageWrapper
      title="Privacy Policy"
      description="Your privacy is important to us. This page explains how Kabutar handles your data."
    >

      <h2 className="text-xl font-semibold text-foreground">
        Information We Collect
      </h2>

      <p>
        Kabutar collects minimal information required to operate the
        messaging platform such as account details and communication
        metadata.
      </p>

      <h2 className="text-xl font-semibold text-foreground">
        How We Use Your Data
      </h2>

      <p>
        Data is used strictly to operate and improve the platform.
        We do not sell user data to third parties.
      </p>

      <h2 className="text-xl font-semibold text-foreground">
        Data Protection
      </h2>

      <p>
        Kabutar implements modern security practices to protect user
        information and communications.
      </p>

    </PageWrapper>
  )
}