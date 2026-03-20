"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Eye, EyeOff, Loader2 } from "lucide-react"

export default function LoginForm() {

  const router = useRouter()
  const API = process.env.NEXT_PUBLIC_API_URL

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    userId: "@",
    password: "",
  })

  /* INPUT CHANGE */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const { name, value } = e.target

    if (name === "userId") {

      let v = value

      if (!v.startsWith("@")) {
        v = "@" + v.replace(/^@+/, "")
      }

      const clean =
        v
          .slice(1)
          .replace(/[^a-zA-Z0-9]/g, "")
          .slice(0, 20)

      setForm({
        ...form,
        userId: "@" + clean
      })

      return
    }

    setForm({
      ...form,
      [name]: value
    })
  }

  /* SUBMIT */

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault()

    if (!API) {
      setError("API configuration missing")
      return
    }

    if (form.userId === "@") {
      setError("Enter a valid user ID")
      return
    }

    setError("")
    setLoading(true)

    try {

      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      })

      if (!res.ok) {
        const text = await res.text()
        console.error("Login error:", text)
        throw new Error("Login failed")
      }

      const data = await res.json()

      // 🔥 IMPORTANT: unify token format
      const token = data.token || data.accessToken

      if (!token) {
        throw new Error("Token not returned")
      }

      // ✅ store token
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", token)
      }

      console.log("✅ Login success")

      // ✅ redirect to app
      router.push("/chat")

    } catch (err) {

      console.error(err)
      setError("Invalid user ID or password")

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="rounded-xl border bg-background p-8 shadow-sm">

      <h1 className="text-2xl font-semibold text-center">
        Login
      </h1>

      <p className="text-muted-foreground text-center mt-2">
        Welcome back
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 mt-8">

        {/* USER ID */}

        <div className="space-y-2">
          <Label>User ID</Label>

          <Input
            name="userId"
            placeholder="@username"
            value={form.userId}
            onChange={handleChange}
            required
          />
        </div>

        {/* PASSWORD */}

        <div className="space-y-2">
          <Label>Password</Label>

          <div className="relative">

            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Your password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-muted-foreground"
            >
              {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
            </button>

          </div>
        </div>

        {/* ERROR */}

        {error && (
          <p className="text-sm text-red-500 text-center">
            {error}
          </p>
        )}

        {/* LOGIN BUTTON */}

        <Button className="w-full" size="lg" disabled={loading}>
          {loading && <Loader2 className="animate-spin mr-2"/>}
          Login
        </Button>

      </form>

      {/* REGISTER */}

      <p className="text-center text-sm text-muted-foreground mt-6">

        Don't have an account?{" "}

        <Link href="/register" className="text-primary hover:underline">
          Create one
        </Link>

      </p>

    </div>
  )
}