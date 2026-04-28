"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"

import { registerSchema } from "@/lib/validation/auth-schema"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { Loader2, CheckCircle, Eye, EyeOff } from "lucide-react"
import { z } from "zod"

type FormData = z.infer<typeof registerSchema>

export default function RegisterForm() {

  const API = process.env.NEXT_PUBLIC_API_URL
  const router = useRouter()

  /* ---------------- STATE ---------------- */

  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null)
  const [emailAvailable, setEmailAvailable] = useState<boolean | null>(null)

  const [checkingUsername, setCheckingUsername] = useState(false)
  const [checkingEmail, setCheckingEmail] = useState(false)

  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const usernameAbortRef = useRef<AbortController | null>(null)
  const emailAbortRef = useRef<AbortController | null>(null)

  /* ---------------- FORM ---------------- */

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid }
  } = useForm<FormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      userId: "@"
    }
  })

  const userId = watch("userId")
  const email = watch("email")
  const password = watch("password") || ""

  /* ---------------- PASSWORD RULES ---------------- */

  const hasLength = password.length >= 8
  const hasUpper = /[A-Z]/.test(password)
  const hasLower = /[a-z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const hasSpecial = /[^A-Za-z0-9]/.test(password)

  const isPasswordValid =
    hasLength && hasUpper && hasLower && hasNumber && hasSpecial

  /* ---------------- USERNAME SANITIZE ---------------- */

  const handleUsernameChange = (value: string) => {
    if (!value.startsWith("@")) {
      value = "@" + value.replace(/^@+/, "")
    }

    const clean = value
      .slice(1)
      .replace(/\s/g, "")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 20)

    setValue("userId", "@" + clean, {
      shouldValidate: true,
      shouldDirty: true
    })
  }

  /* ---------------- USERNAME CHECK ---------------- */

  useEffect(() => {

    if (!userId || userId.length < 5 || errors.userId) {
      setUsernameAvailable(null)
      return
    }

    const timer = setTimeout(async () => {

      usernameAbortRef.current?.abort()
      const controller = new AbortController()
      usernameAbortRef.current = controller

      setCheckingUsername(true)

      try {

        const res = await fetch(
          `${API}/auth/check-username?userId=${encodeURIComponent(userId)}`,
          { signal: controller.signal }
        )

        if (!res.ok) throw new Error()

        const data = await res.json()
        setUsernameAvailable(data.available)

      } catch (err: any) {
        if (err.name !== "AbortError") {
          setUsernameAvailable(null)
        }
      } finally {
        setCheckingUsername(false)
      }

    }, 400)

    return () => clearTimeout(timer)

  }, [userId, API, errors.userId])

  /* ---------------- EMAIL CHECK ---------------- */

  useEffect(() => {

    if (!email || errors.email) {
      setEmailAvailable(null)
      return
    }

    const timer = setTimeout(async () => {

      emailAbortRef.current?.abort()
      const controller = new AbortController()
      emailAbortRef.current = controller

      setCheckingEmail(true)

      try {

        const res = await fetch(
          `${API}/auth/check-email?email=${encodeURIComponent(email)}`,
          { signal: controller.signal }
        )

        if (!res.ok) throw new Error()

        const data = await res.json()
        setEmailAvailable(data.available)

      } catch (err: any) {
        if (err.name !== "AbortError") {
          setEmailAvailable(null)
        }
      } finally {
        setCheckingEmail(false)
      }

    }, 400)

    return () => clearTimeout(timer)

  }, [email, API, errors.email])

  /* ---------------- FORM READY ---------------- */

  const formReady =
    isValid &&
    isPasswordValid &&
    usernameAvailable === true &&
    emailAvailable === true &&
    !checkingUsername &&
    !checkingEmail

  /* ---------------- SUBMIT ---------------- */

  const onSubmit = async (data: FormData) => {

    if (!formReady) {
      alert("Fix all validation errors before submitting")
      return
    }

    try {

      setSubmitting(true)

      const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })

      if (!res.ok) throw new Error()

      router.push("/login")

    } catch {
      alert("Registration failed. Try again.")
    } finally {
      setSubmitting(false)
    }
  }

  /* ---------------- UI ---------------- */

  return (

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      {/* USERNAME */}

      <div className="space-y-2">
        <Label>User ID</Label>

        <div className="relative">
          <Input
            {...register("userId")}
            value={userId}
            onChange={(e) => handleUsernameChange(e.target.value)}
            placeholder="@username"
          />

          {checkingUsername && (
            <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin"/>
          )}

          {!checkingUsername && usernameAvailable && (
            <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500"/>
          )}
        </div>

        {usernameAvailable === false && (
          <p className="text-red-500 text-sm">Username already taken</p>
        )}

        {errors.userId && (
          <p className="text-red-500 text-sm">{errors.userId.message}</p>
        )}
      </div>

      {/* DISPLAY NAME */}

      <div className="space-y-2">
        <Label>Display Name</Label>
        <Input {...register("displayName")} />

        {errors.displayName && (
          <p className="text-red-500 text-sm">{errors.displayName.message}</p>
        )}
      </div>

      {/* EMAIL */}

      <div className="space-y-2">
        <Label>Email</Label>

        <div className="relative">
          <Input {...register("email")} type="email" />

          {checkingEmail && (
            <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin"/>
          )}

          {!checkingEmail && emailAvailable && (
            <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500"/>
          )}
        </div>

        {emailAvailable === false && (
          <p className="text-red-500 text-sm">Email already registered</p>
        )}

        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* PASSWORD */}

      <div className="space-y-2">
        <Label>Password</Label>

        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            {...register("password")}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-9 top-2.5"
          >
            {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
          </button>

          {isPasswordValid && (
            <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500"/>
          )}
        </div>

        {/* PASSWORD RULES */}

        <div className="mt-2 space-y-1">
          <Rule valid={hasLength} text="At least 8 characters" />
          <Rule valid={hasUpper} text="One uppercase letter (A-Z)" />
          <Rule valid={hasLower} text="One lowercase letter (a-z)" />
          <Rule valid={hasNumber} text="One number (0-9)" />
          <Rule valid={hasSpecial} text="One special character (@, #, etc)" />
        </div>

      </div>

      {/* TERMS */}

      <p className="text-xs text-muted-foreground text-center">
        By clicking Continue you agree to the{" "}
        <Link href="/terms" className="underline">Terms</Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link>
      </p>

      {/* SUBMIT */}

      <Button
        className="w-full"
        size="lg"
        disabled={!formReady || submitting}
      >
        {submitting ? "Creating account..." : "Continue"}
      </Button>

    </form>
  )
}

/* ---------------- RULE COMPONENT ---------------- */

function Rule({ valid, text }: { valid: boolean; text: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {valid ? (
        <CheckCircle className="text-green-500" size={16} />
      ) : (
        <div className="w-4 h-4 rounded-full border border-gray-400" />
      )}
      <span className={valid ? "text-green-600" : "text-muted-foreground"}>
        {text}
      </span>
    </div>
  )
}