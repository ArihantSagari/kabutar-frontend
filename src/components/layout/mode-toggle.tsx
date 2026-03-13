"use client"

import { Sun, Moon } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"

export function ModeToggle() {

  const [theme, setTheme] = useState("light")

  useEffect(() => {

    const savedTheme = localStorage.getItem("theme") || "light"
    setTheme(savedTheme)

    document.documentElement.classList.toggle(
      "dark",
      savedTheme === "dark"
    )

  }, [])

  function toggleTheme() {

    const newTheme = theme === "dark" ? "light" : "dark"

    setTheme(newTheme)

    localStorage.setItem("theme", newTheme)

    document.documentElement.classList.toggle(
      "dark",
      newTheme === "dark"
    )
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  )
}