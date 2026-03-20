"use client"

import { ChatMessage, STATUS } from "@/types/chat"
import { formatTime } from "@/lib/time"

interface Props {
  message: ChatMessage
  isSender: boolean
  isGroupedTop?: boolean
  isGroupedBottom?: boolean
}

export default function MessageBubble({
  message,
  isSender,
  isGroupedTop = false,
  isGroupedBottom = false
}: Props) {

  /* ================= BUBBLE SHAPE ================= */

  const base =
    "max-w-[72%] px-4 py-2 text-[14px] leading-snug break-words whitespace-pre-wrap shadow-sm relative"

  const color = isSender
    ? "bg-[#d9fdd3] text-gray-900"
    : "bg-white text-gray-900"

  /* Telegram-style radius logic */
  const radius = isSender
    ? `
      ${isGroupedTop ? "rounded-tr-md" : "rounded-tr-2xl"}
      ${isGroupedBottom ? "rounded-br-md" : "rounded-br-2xl"}
      rounded-tl-2xl rounded-bl-2xl
    `
    : `
      ${isGroupedTop ? "rounded-tl-md" : "rounded-tl-2xl"}
      ${isGroupedBottom ? "rounded-bl-md" : "rounded-bl-2xl"}
      rounded-tr-2xl rounded-br-2xl
    `

  /* spacing between groups */
  const spacing = isGroupedTop ? "mt-[2px]" : "mt-2"

  return (
    <div className={`flex ${isSender ? "justify-end" : "justify-start"} ${spacing}`}>

      <div className={`${base} ${color} ${radius}`}>

        {/* ================= MESSAGE ================= */}
        <span>{message.content}</span>

        {/* ================= META ================= */}
        <div className="flex justify-end items-center gap-1 text-[11px] text-gray-500 mt-[4px]">

          <span>{formatTime(message.timestamp)}</span>

          {/* STATUS (ONLY MY MESSAGE) */}
          {isSender && (
            <span className="flex items-center">

              {message.status === STATUS.SENDING && "⌛"}

              {message.status === STATUS.SENT && (
                <span className="text-gray-500">✓</span>
              )}

              {message.status === STATUS.DELIVERED && (
                <span className="text-gray-500">✓✓</span>
              )}

              {message.status === STATUS.SEEN && (
                <span className="text-[#34b7f1]">✓✓</span>
              )}

            </span>
          )}

        </div>

      </div>

    </div>
  )
}