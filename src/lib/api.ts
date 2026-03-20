"use client"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || ""

async function safeParse(res: Response) {
  try {
    return await res.json()
  } catch {
    return null
  }
}

export async function startChatRequest() {

  // ✅ SSR SAFE
  if (typeof window === "undefined") {
    throw new Error("Client-side only")
  }

  const token = localStorage.getItem("token")

  if (!token) {
    throw new Error("User not authenticated")
  }

  if (!API_BASE) {
    throw new Error("API URL not configured")
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10000)

  try {

    const res = await fetch(`${API_BASE}/chat/start`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      signal: controller.signal,
    })

    clearTimeout(timeout)

    const data = await safeParse(res)

    if (!res.ok) {
      throw new Error(
        data?.message ||
        data?.error ||
        "Chat start failed"
      )
    }

    return data

  } catch (error: any) {

    if (error.name === "AbortError") {
      throw new Error("Request timeout")
    }

    console.error("Chat start API error:", error)

    throw error
  }
}