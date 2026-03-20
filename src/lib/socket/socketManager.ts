"use client"

import { Client, IMessage, StompSubscription } from "@stomp/stompjs"
import SockJS from "sockjs-client"

type EventHandler = (event: any) => void

type OutgoingMessage = {
  id: string
  content: string
}

type SeenPayload = {
  messageId: string
  timestamp: number
}

class SocketManager {

  private client: Client | null = null
  private connecting = false

  private subscriptions = new Map<string, StompSubscription>()
  private pending = new Map<string, EventHandler>()

  private messageQueue: (() => void)[] = []

  private heartbeatInterval: ReturnType<typeof setInterval> | null = null
  private lastTypingTime = 0

  private WS_URL = `${process.env.NEXT_PUBLIC_API_URL}/ws`

  /* =================================================
     CONNECT
  ================================================= */

  connect(token: string) {

    if (this.client?.active || this.connecting) return

    console.log("🔌 Connecting WebSocket")
    this.connecting = true

    this.client = new Client({
      webSocketFactory: () => new SockJS(this.WS_URL),

      connectHeaders: {
        Authorization: `Bearer ${token}`
      },

      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
      connectionTimeout: 10000,

      debug: msg => {
        if (process.env.NODE_ENV === "development") {
          console.log("[STOMP]", msg)
        }
      }
    })

    this.client.onConnect = () => {

      console.log("✅ WebSocket connected")
      this.connecting = false

      this.subscriptions.clear()

      this.pending.forEach((handler, topic) => {
        this.subscribeInternal(topic, handler)
      })

      const queue = [...this.messageQueue]
      this.messageQueue = []
      queue.forEach(fn => fn())

      this.sendHeartbeat()
      this.startHeartbeat()
    }

    this.client.onStompError = frame => {
      console.error("❌ STOMP ERROR:", frame.headers["message"])
      console.error(frame.body)
    }

    this.client.onWebSocketClose = () => {
      console.warn("⚠️ WebSocket closed")
      this.stopHeartbeat()
    }

    this.client.activate()
  }

  /* =================================================
     HEARTBEAT
  ================================================= */

  private startHeartbeat() {
    if (this.heartbeatInterval) return

    this.heartbeatInterval = setInterval(() => {
      this.sendHeartbeat()
    }, 8000)
  }

  private stopHeartbeat() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval)
      this.heartbeatInterval = null
    }
  }

  sendHeartbeat() {
    if (!this.client?.connected) return

    this.client.publish({
      destination: "/app/presence/heartbeat",
      body: "{}"
    })
  }

  /* =================================================
     SAFE PUBLISH
  ================================================= */

  private publish(destination: string, body?: any) {

    const execute = () => {

      if (!this.client?.connected) return

      this.client.publish({
        destination,
        body: body
          ? typeof body === "string"
            ? body
            : JSON.stringify(body)
          : undefined
      })
    }

    if (!this.client?.connected) {

      if (this.messageQueue.length > 100) {
        this.messageQueue.shift()
      }

      this.messageQueue.push(execute)
      return
    }

    execute()
  }

  /* =================================================
     SUBSCRIBE
  ================================================= */

  subscribe(topic: string, handler: EventHandler) {

    if (this.pending.has(topic)) {
      return () => {}
    }

    this.pending.set(topic, handler)

    if (this.client?.connected) {
      this.subscribeInternal(topic, handler)
    }

    return () => this.unsubscribe(topic)
  }

  private subscribeInternal(topic: string, handler: EventHandler) {

    if (!this.client) return

    if (this.subscriptions.has(topic)) {
      this.subscriptions.get(topic)?.unsubscribe()
    }

    console.log("📡 Subscribing:", topic)

    const sub = this.client.subscribe(topic, (msg: IMessage) => {
      try {
        handler(JSON.parse(msg.body))
      } catch {
        handler(msg.body)
      }
    })

    this.subscriptions.set(topic, sub)
  }

  unsubscribe(topic: string) {
    const sub = this.subscriptions.get(topic)

    if (sub) {
      sub.unsubscribe()
      this.subscriptions.delete(topic)
    }

    this.pending.delete(topic)
  }

  /* =================================================
     MATCHMAKING
  ================================================= */

  sendMatchmaking() {
    this.publish("/app/chat/matchmaking", {})
  }

  /* =================================================
     CHAT EVENTS
  ================================================= */

  sendMessage(roomId: string, message: OutgoingMessage) {
    this.publish(`/app/chat/${roomId}`, message)
  }

  sendTyping(roomId: string) {

    const now = Date.now()

    if (now - this.lastTypingTime < 800) return

    this.lastTypingTime = now

    this.publish(`/app/chat/${roomId}/typing`, {})
  }

  sendStopTyping(roomId: string) {
    this.publish(`/app/chat/${roomId}/stop-typing`, {})
  }

  /* =================================================
     DELIVERY
  ================================================= */

  sendDelivered(roomId: string, messageId: string) {
    this.publish(`/app/chat/${roomId}/delivered`, { messageId })
  }

  /* ✅ FIXED SEEN */

  sendSeen(roomId: string, payload: SeenPayload) {
    this.publish(`/app/chat/${roomId}/seen`, payload)
  }

  /* =================================================
     CONTROL
  ================================================= */

  sendSkip(roomId: string) {
    this.publish(`/app/chat/${roomId}/skip`, {})
  }

  sendEnd(roomId: string) {
    this.publish(`/app/chat/${roomId}/end`, {})
  }

  /* =================================================
     STATE
  ================================================= */

  isConnected() {
    return this.client?.connected ?? false
  }

  /* =================================================
     DISCONNECT
  ================================================= */

  disconnect() {

    console.log("🛑 Disconnecting socket")

    this.subscriptions.forEach(sub => sub.unsubscribe())

    this.subscriptions.clear()
    this.pending.clear()
    this.messageQueue = []

    this.stopHeartbeat()

    this.client?.deactivate()
    this.client = null
  }
}

export const socketManager = new SocketManager()