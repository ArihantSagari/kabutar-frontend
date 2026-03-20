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
    defaultValues: {
      userId: "@"
    }
  })

  const password = watch("password")
  const userId = watch("userId")
  const email = watch("email")

  /* PASSWORD VALIDATION */

  const isPasswordValid =
    password &&
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)

  /* USERNAME SANITIZER */

  const handleUsernameChange = (value: string) => {

    if (!value.startsWith("@")) {
      value = "@" + value.replace(/^@+/, "")
    }

    value = value.replace(/\s/g, "")

    const clean =
      value
        .slice(1)
        .replace(/[^a-zA-Z0-9]/g, "")
        .slice(0, 20)

    setValue("userId", "@" + clean, {
      shouldValidate: true,
      shouldDirty: true
    })
  }

  /* USERNAME AVAILABILITY CHECK */

  useEffect(() => {

    if (!userId || userId.length < 5) {
      setUsernameAvailable(null)
      return
    }

    const timer = setTimeout(async () => {

      setCheckingUsername(true)

      try {

        const res = await fetch(
          `${API}/auth/check-username?userId=${encodeURIComponent(userId)}`
        )

        if (!res.ok) throw new Error()

        const data = await res.json()

        setUsernameAvailable(data.available)

      } catch {

        setUsernameAvailable(null)

      }

      setCheckingUsername(false)

    }, 300)

    return () => clearTimeout(timer)

  }, [userId, API])


  /* EMAIL AVAILABILITY CHECK */

  useEffect(() => {

    if (!email || !email.includes("@")) {
      setEmailAvailable(null)
      return
    }

    const timer = setTimeout(async () => {

      setCheckingEmail(true)

      try {

        const res = await fetch(
          `${API}/auth/check-email?email=${encodeURIComponent(email)}`
        )

        if (!res.ok) throw new Error()

        const data = await res.json()

        setEmailAvailable(data.available)

      } catch {

        setEmailAvailable(null)

      }

      setCheckingEmail(false)

    }, 300)

    return () => clearTimeout(timer)

  }, [email, API])


  /* REGISTER SUBMIT */

  const onSubmit = async (data: FormData) => {

    try {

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

      alert("Registration failed")

    }

  }

  const formReady =
    isValid &&
    usernameAvailable === true &&
    emailAvailable === true &&
    isPasswordValid

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >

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

        <p className="text-xs text-muted-foreground">
          Must start with @ and contain letters or numbers.
        </p>

        {usernameAvailable === false && (
          <p className="text-red-500 text-sm">
            Username already taken
          </p>
        )}

        {errors.userId && (
          <p className="text-red-500 text-sm">
            {errors.userId.message}
          </p>
        )}

      </div>


      {/* DISPLAY NAME */}

      <div className="space-y-2">

        <Label>Display Name</Label>

        <Input
          {...register("displayName")}
          placeholder="Enter display name"
        />

        {errors.displayName && (
          <p className="text-red-500 text-sm">
            {errors.displayName.message}
          </p>
        )}

      </div>


      {/* EMAIL */}

      <div className="space-y-2">

        <Label>Email</Label>

        <div className="relative">

          <Input
            {...register("email")}
            type="email"
            placeholder="Enter email"
          />

          {checkingEmail && (
            <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin"/>
          )}

          {!checkingEmail && emailAvailable && (
            <CheckCircle className="absolute right-3 top-3 h-4 w-4 text-green-500"/>
          )}

        </div>

        {emailAvailable === false && (
          <p className="text-red-500 text-sm">
            Email already registered
          </p>
        )}

        {errors.email && (
          <p className="text-red-500 text-sm">
            {errors.email.message}
          </p>
        )}

      </div>


      {/* PASSWORD */}

      <div className="space-y-2">

        <Label>Password</Label>

        <div className="relative">

          <Input
            type={showPassword ? "text" : "password"}
            {...register("password")}
            placeholder="Create password"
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

        <PasswordStrength password={password || ""}/>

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
        disabled={!formReady}
      >
        Continue
      </Button>

    </form>
  )
}