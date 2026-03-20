"use client"

import zxcvbn from "zxcvbn"

export default function PasswordStrength({ password }: { password: string }) {

  const result = zxcvbn(password)

  const score = result.score

  const labels = [
    "Very Weak",
    "Weak",
    "Fair",
    "Strong",
    "Very Strong"
  ]

  return (
    <div className="mt-2">

      <div className="w-full h-2 rounded bg-muted overflow-hidden">

        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${(score + 1) * 20}%` }}
        />

      </div>

      {password && (
        <p className="text-xs text-muted-foreground mt-1">
          {labels[score]}
        </p>
      )}

    </div>
  )
}