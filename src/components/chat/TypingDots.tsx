"use client"

export default function TypingDots() {
  return (
    <span className="flex items-center gap-1">

      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]" />

      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]" />

      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" />

    </span>
  )
}