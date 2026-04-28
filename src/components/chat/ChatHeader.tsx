"use client"

import { useMemo, useEffect, useState } from "react"
import {
  ArrowLeft,
  UserPlus,
  SkipForward,
  PhoneOff
} from "lucide-react"

type Props = {
  currentUser: string
  online: boolean
  lastSeen?: number | null
  username?: string
  isFriend?: boolean

  typingUsers?: string[]   // ✅ FIXED

  onBack?: () => void
  onSkip?: () => void
  onAddFriend?: () => void
  onEnd?: () => void
}

export default function ChatHeader({
  currentUser,
  online,
  lastSeen,
  username,
  isFriend = false,
  typingUsers = [],
  onBack,
  onSkip,
  onAddFriend,
  onEnd
}: Props) {

  /* ================= DISPLAY ================= */

  const displayName = isFriend
    ? username || "Friend"
    : "Anonymous"

  const avatarLetter = displayName.charAt(0).toUpperCase()

  /* ================= TIMER ================= */

  const [, tick] = useState(0)

  useEffect(() => {
    if (online || !lastSeen) return

    const i = setInterval(() => tick(t => t + 1), 10000)
    return () => clearInterval(i)
  }, [online, lastSeen])

  /* ================= LAST SEEN ================= */

  const lastSeenText = useMemo(() => {

    if (!lastSeen) return "offline"

    const diff = Math.floor((Date.now() - lastSeen) / 1000)

    if (diff < 60) return "last seen just now"
    if (diff < 3600) return `last seen ${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `last seen ${Math.floor(diff / 3600)}h ago`

    return `last seen ${Math.floor(diff / 86400)}d ago`

  }, [lastSeen])

  /* ================= STATUS ================= */

  const isTyping = typingUsers.length > 0

  const statusText = useMemo(() => {
    if (isTyping) return "typing..."
    if (online) return "online"
    return lastSeenText
  }, [isTyping, online, lastSeenText])

  /* ================= UI ================= */

  return (
    <header className="flex items-center justify-between h-[64px] px-3 bg-white border-b shadow-sm">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {onBack && (
          <button
            onClick={onBack}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 active:scale-95 transition"
          >
            <ArrowLeft size={22}/>
          </button>
        )}

        {/* Avatar */}
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
            {avatarLetter}
          </div>

          {/* Online dot */}
          {online && !isTyping && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"/>
          )}
        </div>

        {/* Name + Status */}
        <div className="flex flex-col leading-tight">

          <span className="font-semibold text-sm">
            {displayName}
          </span>

          <span
            className={`text-xs transition ${
              isTyping
                ? "text-blue-500 animate-pulse"
                : "text-gray-500"
            }`}
          >
            {statusText}
          </span>

        </div>

      </div>

      {/* RIGHT ACTIONS */}
      <div className="flex gap-1">

        {!isFriend && onAddFriend && (
          <button
            onClick={onAddFriend}
            className="p-2 hover:bg-gray-100 rounded-full active:scale-95 transition"
            title="Add Friend"
          >
            <UserPlus size={18}/>
          </button>
        )}

        {onSkip && (
          <button
            onClick={onSkip}
            className="p-2 hover:bg-gray-100 rounded-full active:scale-95 transition"
            title="Skip"
          >
            <SkipForward size={18}/>
          </button>
        )}

        {onEnd && (
          <button
            onClick={onEnd}
            className="p-2 text-red-500 hover:bg-red-50 rounded-full active:scale-95 transition"
            title="End Chat"
          >
            <PhoneOff size={18}/>
          </button>
        )}

      </div>

    </header>
  )
}