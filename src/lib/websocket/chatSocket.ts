"use client"

import { Client, IMessage, StompSubscription } from "@stomp/stompjs"
import SockJS from "sockjs-client"

let client: Client | null = null
let subscription: StompSubscription | null = null

const WS_URL = `${process.env.NEXT_PUBLIC_API_URL}/ws`

export function connectChatSocket(
  token: string,
  roomId: string,
  onEvent: (event: any) => void
) {

  if (!client) {

    client = new Client({

      webSocketFactory: () => new SockJS(WS_URL),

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

      console.log("STOMP Connected")

      subscribeRoom(roomId, onEvent)

    }

    client.onStompError = (frame) => {

      console.error("STOMP error:", frame.headers["message"])
      console.error(frame.body)

    }

    client.activate()

  } else {

    if (client.connected) {
      subscribeRoom(roomId, onEvent)
    }

  }

  return createAPI(roomId)
}

function subscribeRoom(roomId: string, onEvent: (event: any) => void) {

  if (!client?.connected) return

  if (subscription) {
    subscription.unsubscribe()
    subscription = null
  }

  subscription = client.subscribe(
    `/topic/chat/${roomId}`,
    (msg: IMessage) => {

      try {

        const event = JSON.parse(msg.body)

        console.log("EVENT RECEIVED:", event)

        onEvent(event)

      } catch (err) {

        console.error("Invalid message:", msg.body)

      }

    }
  )

  console.log("Subscribed to room:", roomId)

}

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

      if (subscription) {
        subscription.unsubscribe()
        subscription = null
      }

      client?.deactivate()
      client = null

    }

  }

}