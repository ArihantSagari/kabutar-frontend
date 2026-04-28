const API_BASE = process.env.NEXT_PUBLIC_API_URL

if (!API_BASE) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined")
}

export async function startChatRequest(token: string) {

  try {

    const res = await fetch(`${API_BASE}/chat/start`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    })

    if (!res.ok) {

      let message = "Chat start failed"

      try {
        const data = await res.json()
        message = data.message || message
      } catch {
        message = await res.text()
      }

      throw new Error(message)
    }

    return await res.json()

  } catch (error) {

    console.error("Chat start API error:", error)

    throw error
  }
}