import LoginForm from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4">

      <div className="w-full max-w-md">

        <LoginForm />

      </div>

    </div>
  )
}