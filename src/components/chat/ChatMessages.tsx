"use client"

import { ChatMessage } from "@/types/chat"
import { useEffect, useRef, useMemo, useState } from "react"
import MessageBubble from "./MessageBubble"

type Props = {
  messages: ChatMessage[]
  username: string | null
}

export default function ChatMessages({ messages, username }: Props) {

  const containerRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const [showScrollBtn, setShowScrollBtn] = useState(false)

  /* =================================================
   SCROLL DETECTION
  ================================================= */

  const isNearBottom = () => {
    const el = containerRef.current
    if (!el) return true

    return (
      el.scrollHeight - el.scrollTop - el.clientHeight < 120
    )
  }

  const scrollToBottom = (smooth = true) => {
    bottomRef.current?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto"
    })
  }

  /* =================================================
   SMART AUTO SCROLL
  ================================================= */

  useEffect(() => {

    const lastMessage = messages[messages.length - 1]

    const mine =
      lastMessage?.sender?.toLowerCase() ===
      username?.toLowerCase()

    if (mine || isNearBottom()) {
      requestAnimationFrame(() => scrollToBottom(true))
      setShowScrollBtn(false)
    } else {
      setShowScrollBtn(true)
    }

  }, [messages])

  /* =================================================
   SCROLL LISTENER
  ================================================= */

  useEffect(() => {

    const el = containerRef.current
    if (!el) return

    const handleScroll = () => {
      setShowScrollBtn(!isNearBottom())
    }

    el.addEventListener("scroll", handleScroll)

    return () => el.removeEventListener("scroll", handleScroll)

  }, [])

  /* =================================================
   DATE FORMATTER (OPTIMIZED)
  ================================================= */

  const formatDate = useMemo(() => {

    const today = new Date().toDateString()
    const yesterdayDate = new Date()
    yesterdayDate.setDate(yesterdayDate.getDate() - 1)
    const yesterday = yesterdayDate.toDateString()

    return (timestamp: number) => {

      const date = new Date(timestamp).toDateString()

      if (date === today) return "Today"
      if (date === yesterday) return "Yesterday"

      return new Date(timestamp).toLocaleDateString([], {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    }

  }, [])

  /* =================================================
   EMPTY STATE
  ================================================= */

  if (!messages.length) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm bg-[#efeae2]">
        Start a conversation 👋
      </div>
    )
  }

  /* =================================================
   RENDER
  ================================================= */

  return (

    <div
      ref={containerRef}
      className="relative flex-1 overflow-y-auto px-3 py-3 bg-[#efeae2]"
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.15] bg-[url('/chat-bg.png')] pointer-events-none" />

      <div className="relative flex flex-col gap-[2px]">

        {messages.map((message, index) => {

          const isMine =
            message.sender?.toLowerCase() === username?.toLowerCase()

          const prev = messages[index - 1]
          const next = messages[index + 1]

          /* ================= SAME DAY ================= */

          const sameDay = (a: number, b: number) =>
            new Date(a).toDateString() === new Date(b).toDateString()

          /* ================= GROUPING ================= */

          const isGroupedTop =
            prev &&
            prev.sender === message.sender &&
            sameDay(prev.timestamp, message.timestamp) &&
            message.timestamp - prev.timestamp < 60000

          const isGroupedBottom =
            next &&
            next.sender === message.sender &&
            sameDay(next.timestamp, message.timestamp) &&
            next.timestamp - message.timestamp < 60000

          /* ================= DATE LABEL ================= */

          const showDate =
            !prev ||
            !sameDay(prev.timestamp, message.timestamp)

          const key = message.id || `${message.timestamp}-${index}`

          return (
            <div key={key}>

              {/* DATE */}
              {showDate && (
                <div className="flex justify-center my-3">
                  <span className="text-[11px] px-3 py-1 rounded-full bg-white/70 backdrop-blur text-gray-600 shadow-sm">
                    {formatDate(message.timestamp)}
                  </span>
                </div>
              )}

              <MessageBubble
                message={message}
                isSender={isMine}
                isGroupedTop={!!isGroupedTop}
                isGroupedBottom={!!isGroupedBottom}
              />

            </div>
          )
        })}

        <div ref={bottomRef} />

      </div>

      {/* SCROLL TO BOTTOM BUTTON */}
      {showScrollBtn && (
        <button
          onClick={() => scrollToBottom(true)}
          className="absolute bottom-4 right-4 bg-blue-500 text-white px-3 py-2 rounded-full shadow-lg text-xs"
        >
          ↓ New Messages
        </button>
      )}

    </div>
  )
}