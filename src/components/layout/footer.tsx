export default function Footer() {

  return (

    <footer className="border-t py-10">

      <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row justify-between">

        <p className="text-muted-foreground">

          © 2026 Kabutar

        </p>

        <div className="flex gap-6 mt-4 md:mt-0">

          <a href="/privacy">Privacy</a>
          <a href="/security">Security</a>
          <a href="/faq">FAQ</a>

        </div>

      </div>

    </footer>

  )
}