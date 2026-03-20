import PageWrapper from "@/components/landing/page-wrapper"

export default function SecurityPage() {
  return (
    <PageWrapper
      title="Security"
      description="Kabutar is designed with modern security practices to keep conversations safe."
    >

      <h2 className="text-xl font-semibold text-foreground">
        Secure Infrastructure
      </h2>

      <p>
        Our platform uses modern backend infrastructure and secure
        communication protocols to ensure system reliability.
      </p>

      <h2 className="text-xl font-semibold text-foreground">
        Encryption
      </h2>

      <p>
        Messages are transmitted over encrypted channels to protect
        user communication from unauthorized access.
      </p>

      <h2 className="text-xl font-semibold text-foreground">
        Abuse Prevention
      </h2>

      <p>
        Kabutar includes reporting and blocking tools to prevent
        harassment and protect users.
      </p>

    </PageWrapper>
  )
}