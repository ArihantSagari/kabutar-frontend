"use client"

import {
  createContext,
  useContext,
  useEffect,
  useRef
} from "react"

import { socketManager } from "./socketManager"

const SocketContext = createContext(socketManager)

export function SocketProvider({
  children
}: {
  children: React.ReactNode
}) {

  const initialized = useRef(false)

  useEffect(() => {

    if (initialized.current) return
    initialized.current = true

    if (typeof window === "undefined") return

    const token = localStorage.getItem("accessToken")

    if (!token) {
      console.warn("⚠️ No access token found")
      return
    }

    socketManager.connect(token)

    return () => {
      socketManager.disconnect()
    }

  }, [])

  return (
    <SocketContext.Provider value={socketManager}>
      {children}
    </SocketContext.Provider>
  )
}

/* ✅ HOOK (CORRECT PLACE) */

export function useSocket() {
  return useContext(SocketContext)
}