"use client"

import { socketManager } from "@/lib/socket/socketManager"

interface MatchOptions {
 username: string
 onMatch: (roomId: string) => void
}

let activeTopic: string | null = null

/* ------------------------------------------------ */
/* START MATCHMAKING                                */
/* ------------------------------------------------ */

export function startMatchmaking({
 username,
 onMatch
}: MatchOptions) {

 const topic = `/user/queue/match`

 if (activeTopic === topic) {
  console.log("⚠️ Already subscribed to matchmaking")
  return
 }

 activeTopic = topic

 console.log("🎯 Subscribing to match topic:", topic)

 socketManager.subscribe(topic, (event: any) => {

  let roomId: string | null = null

  if (typeof event === "string") {
   roomId = event
  }

  if (typeof event === "object" && event?.roomId) {
   roomId = event.roomId
  }

  if (!roomId) return

  console.log("🎯 Match received:", roomId)

  onMatch(roomId)

 })
}

/* ------------------------------------------------ */
/* STOP MATCHMAKING                                 */
/* ------------------------------------------------ */

export function stopMatchmaking() {

 if (!activeTopic) return

 console.log("🛑 Unsubscribing from match topic:", activeTopic)

 socketManager.unsubscribe(activeTopic)

 activeTopic = null

}