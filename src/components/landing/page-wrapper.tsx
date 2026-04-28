export default function PageWrapper({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="py-24">

      <div className="mx-auto max-w-4xl px-4">

        <header className="mb-12">

          <h1 className="text-4xl font-bold tracking-tight">
            {title}
          </h1>

          {description && (
            <p className="text-muted-foreground mt-4">
              {description}
            </p>
          )}

        </header>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          {children}
        </div>

      </div>

    </section>
  )
}