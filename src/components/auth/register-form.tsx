"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"

import { registerSchema } from "@/lib/validation/auth-schema"
import PasswordStrength from "./password-strength"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { Loader2, CheckCircle, Eye, EyeOff } from "lucide-react"
import { z } from "zod"

type FormData = z.infer<typeof registerSchema>

export default function RegisterForm() {

  const API = process.env.NEXT_PUBLIC_API_URL
  const router = useRouter()

  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null)
  const [emailAvailable, setEmailAvailable] = useState<boolean | null>(null)

  const [checkingUsername, setCheckingUsername] = useState(false)
  const [checkingEmail, setCheckingEmail] = useState(false)

  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid }
  } = useForm<FormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: { userId: "@" }
  })

  const password = watch("password")
  const userId = watch("userId")
  const email = watch("email")

  /* DEBUG (VERY IMPORTANT) */
  useEffect(() => {
    console.log("API URL:", API)
  }, [API])
console.log("API:", process.env.NEXT_PUBLIC_API_URL)
  /* PASSWORD VALIDATION */

  const isPasswordValid =
    password &&
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)

  /* USERNAME FORMAT */

  const handleUsernameChange = (value: string) => {

    if (!value.startsWith("@")) {
      value = "@" + value.replace(/^@+/, "")
    }

    value = value.replace(/\s/g, "")

    const clean = value
      .slice(1)
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 20)

    setValue("userId", "@" + clean, {
      shouldValidate: true,
      shouldDirty: true
    })
  }

  /* 🔥 USERNAME CHECK (FIXED) */

  useEffect(() => {

    if (!API) return

    if (!userId || userId.length < 3) {
      setUsernameAvailable(null)
      return
    }

    const timer = setTimeout(async () => {

      console.log("🔥 Checking username:", userId)

      setCheckingUsername(true)

      try {

        const url = `${API}/auth/check-username?userId=${encodeURIComponent(userId)}`
        console.log("🌐 API:", url)

        const res = await fetch(url)

        console.log("📡 Status:", res.status)

        if (!res.ok) {
          const text = await res.text()
          console.error("❌ API error:", text)
          throw new Error()
        }

        const data = await res.json()

        console.log("✅ Username response:", data)

        setUsernameAvailable(data.available)

      } catch (err) {

        console.error("❌ Username check failed:", err)

        setUsernameAvailable(null)

      } finally {
        setCheckingUsername(false)
      }

    }, 500)

    return () => clearTimeout(timer)

  }, [userId]) // ✅ IMPORTANT: only userId

  /* 🔥 EMAIL CHECK (FIXED SAME WAY) */

  useEffect(() => {

    if (!API) return

    if (!email || !email.includes("@")) {
      setEmailAvailable(null)
      return
    }

    const timer = setTimeout(async () => {

      console.log("🔥 Checking email:", email)

      setCheckingEmail(true)

      try {

        const url = `${API}/auth/check-email?email=${encodeURIComponent(email)}`
        console.log("🌐 API:", url)

        const res = await fetch(url)

        if (!res.ok) {
          const text = await res.text()
          console.error("❌ Email API error:", text)
          throw new Error()
        }

        const data = await res.json()

        console.log("✅ Email response:", data)

        setEmailAvailable(data.available)

      } catch (err) {

        console.error("❌ Email check failed:", err)

        setEmailAvailable(null)

      } finally {
        setCheckingEmail(false)
      }

    }, 500)

    return () => clearTimeout(timer)

  }, [email])

  /* REGISTER */

  const onSubmit = async (data: FormData) => {

    try {

      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })

      if (!res.ok) {
        const err = await res.text()
        console.error("Register error:", err)
        throw new Error()
      }

      const result = await res.json()

      if (!result.token) {
        throw new Error("Token not returned")
      }

      localStorage.setItem("accessToken", result.token)

      console.log("✅ Registered + Logged in")

      router.push("/chat")

    } catch (e) {
      console.error(e)
      alert("Registration failed")
    }
  }

  const formReady =
    isValid &&
    usernameAvailable === true &&
    emailAvailable === true &&
    isPasswordValid

  return (

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      <div className="space-y-2">
        <Label>User ID</Label>

        <div className="relative">
          <Input
            {...register("userId")}
            value={userId}
            onChange={(e) => handleUsernameChange(e.target.value)}
            placeholder="@username"
          />

          {checkingUsername && <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin"/>}
          {!checkingUsername && usernameAvailable && <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500"/>}
        </div>

        {usernameAvailable === false && <p className="text-red-500 text-sm">Username already taken</p>}
        {errors.userId && <p className="text-red-500 text-sm">{errors.userId.message}</p>}
      </div>

      {/* other fields unchanged */}

      <Button className="w-full" size="lg" disabled={!formReady}>
        Continue
      </Button>

    </form>
  )
}