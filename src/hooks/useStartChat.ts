"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"

import { socketManager } from "@/lib/socket/socketManager"
import { useChatMatch } from "./useChatMatch"
import { useChatStore } from "@/lib/store/chatStore"

/* ================= TYPES ================= */

type Status =
  | "idle"
  | "connecting"
  | "waiting"
  | "matched"

/* ========================================================= */

export function useStartChat() {

  const router = useRouter()

  const setRoomId = useChatMatch(s => s.setRoomId)
  const addChat = useChatStore(s => s.addChat)

  const [status, setStatus] = useState<Status>("idle")

  const statusRef = useRef<Status>("idle")
  const subscribedRef = useRef(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* ================= SYNC REF ================= */

  useEffect(() => {
    statusRef.current = status
  }, [status])

  /* ================= CLEANUP ================= */

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  /* ================= START CHAT ================= */

  const startChat = () => {

    if (
      statusRef.current === "waiting" ||
      statusRef.current === "connecting"
    ) {
      return
    }

    console.log("🚀 Start Chat")

    const token = localStorage.getItem("accessToken")

    /* ❌ NO TOKEN */
    if (!token) {
      console.warn("❌ No token → redirect")
      router.replace("/login")
      return
    }

    setStatus("connecting")

    /* ================= CONNECT SOCKET ================= */

    socketManager.connect(token)

    /* ================= SUBSCRIBE MATCH (ONLY ONCE) ================= */

    if (!subscribedRef.current) {

      subscribedRef.current = true

      socketManager.subscribe("/user/queue/match", (event: any) => {

        console.log("🎯 Match received:", event)

        const roomId = event?.roomId
        if (!roomId) return

        /* 🔥 CRITICAL FIX: ADD CHAT TO SIDEBAR */
        addChat(roomId)

        setStatus("matched")

        setRoomId(roomId)

        /* NAVIGATE TO CHAT */
        router.push(`/chat/${roomId}`)

        /* CLEAR TIMEOUT */
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }

      })
    }

    /* ================= SEND MATCHMAKING ================= */

    socketManager.sendMatchmaking()

    setStatus("waiting")

    /* ================= TIMEOUT ================= */

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {

      if (statusRef.current === "waiting") {

        console.warn("⚠️ Matchmaking timeout")

        setStatus("idle")

      }

    }, 20000)
  }

  /* ================= RESET ================= */

  const resetChat = () => {

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    setStatus("idle")
  }

  /* ================= RETURN ================= */

  return {
    startChat,
    resetChat,
    status
  }
}