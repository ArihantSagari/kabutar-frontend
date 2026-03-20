import RegisterForm from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4">

      <div className="w-full max-w-md">

        <RegisterForm />

      </div>

    </div>
  )
}