"use client"

import { Client, IMessage, StompSubscription } from "@stomp/stompjs"
import SockJS from "sockjs-client"

let client: Client | null = null
let subscription: StompSubscription | null = null

export function connectChatSocket(
  token: string,
  roomId: string,
  onEvent: (event: any) => void
) {

  const WS_URL = `${process.env.NEXT_PUBLIC_API_URL}/ws?token=${token}` // ✅ FIX

  if (!client) {

    client = new Client({

      // ✅ IMPORTANT: pass token in URL
      webSocketFactory: () => new SockJS(WS_URL),

      // ❌ optional (not reliable in SockJS)
      connectHeaders: {
        Authorization: `Bearer ${token}`
      },

      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,

      debug: (msg) => {
        if (process.env.NODE_ENV === "development") {
          console.log("[STOMP]", msg)
        }
      }

    })

    client.onConnect = () => {

      console.log("✅ STOMP Connected")

      subscribeRoom(roomId, onEvent)
    }

    client.onStompError = (frame) => {

      console.error("❌ STOMP error:", frame.headers["message"])
      console.error(frame.body)
    }

    client.onWebSocketClose = () => {
      console.warn("⚠️ WebSocket closed")
    }

    client.activate()

  } else {

    if (client.connected) {
      subscribeRoom(roomId, onEvent)
    }
  }

  return createAPI(roomId)
}

/* ================= SUBSCRIBE ================= */

function subscribeRoom(roomId: string, onEvent: (event: any) => void) {

  if (!client?.connected) return

  // ✅ clean old subscription
  if (subscription) {
    subscription.unsubscribe()
    subscription = null
  }

  subscription = client.subscribe(
    `/topic/chat/${roomId}`,
    (msg: IMessage) => {

      try {

        const event = JSON.parse(msg.body)

        console.log("📩 EVENT RECEIVED:", event)

        onEvent(event)

      } catch {

        console.error("❌ Invalid message:", msg.body)
      }
    }
  )

  console.log("📡 Subscribed to room:", roomId)
}

/* ================= API ================= */

function createAPI(roomId: string) {

  return {

    sendMessage(content: string) {

      if (!client?.connected) return

      client.publish({
        destination: `/app/chat/${roomId}`,
        body: JSON.stringify({ content })
      })
    },

    sendTyping() {

      if (!client?.connected) return

      client.publish({
        destination: `/app/chat/${roomId}/typing`,
        body: "{}"
      })
    },

    disconnect() {

      console.log("🛑 Disconnecting socket")

      if (subscription) {
        subscription.unsubscribe()
        subscription = null
      }

      client?.deactivate()
      client = null
    }
  }
}