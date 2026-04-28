"use client"

import {
  useEffect,
  useState,
  useCallback,
  useRef
} from "react"

import { useRouter } from "next/navigation"
import { useSocket } from "@/lib/socket/socketContext"
import { useStartChat } from "@/hooks/useStartChat"
import { useChatStore } from "@/lib/store/chatStore"

import { ChatMessage, ChatEvent, STATUS } from "@/types/chat"

import ChatPanel from "./ChatPanel"
import ChatHeader from "./ChatHeader"
import ChatMessages from "./ChatMessages"
import ChatInput from "./ChatInput"

type Props = {
  roomId: string
}

type ChatStatus = "matching" | "active" | "closed"

export default function ChatRoom({ roomId }: Props) {

  const socket = useSocket()
  const router = useRouter()
  const { startChat } = useStartChat()

  const upsertMessage = useChatStore(s => s.upsertMessage)
  const setTypingStore = useChatStore(s => s.setTyping)

  /* ================= STATE ================= */

  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [typingUsers, setTypingUsers] = useState<string[]>([])
  const [online, setOnline] = useState(false)
  const [lastSeen, setLastSeen] = useState<number | null>(null)

  const [status, setStatus] = useState<ChatStatus>("matching")
  const [systemMessage, setSystemMessage] = useState("Searching for someone...")

  /* ================= REFS ================= */

  const usernameRef = useRef("guest")
  const typingTimeouts = useRef<Record<string, NodeJS.Timeout>>({})
  const stopTypingTimeout = useRef<NodeJS.Timeout | null>(null)
  const seenSet = useRef(new Set<string>())

  /* ================= USER ================= */

  useEffect(() => {
    usernameRef.current =
      (localStorage.getItem("username") || "guest").toLowerCase()
  }, [])

  /* ================= MATCH DETECT ================= */

  useEffect(() => {
    if (roomId) {
      setStatus("active")
      setSystemMessage("")
    }
  }, [roomId])

  /* ================= PRESENCE ================= */

  useEffect(() => {
    if (!socket) return

    return socket.subscribe("/topic/presence", (event: any) => {

      const sender = event.user?.toLowerCase()
      if (!sender || sender === usernameRef.current) return

      if (event.status === "ONLINE") {
        setOnline(true)
        setLastSeen(null)
      } else {
        setOnline(false)
        setLastSeen(event.timestamp ?? Date.now())
      }
    })

  }, [socket])

  /* ================= EVENTS ================= */

  const handleEvent = useCallback((event: ChatEvent) => {

    if (!event?.type || event.roomId !== roomId) return

    const sender = event.sender?.toLowerCase()
    const current = usernameRef.current

    /* ===== MESSAGE ===== */

    if (event.type === "MESSAGE" && event.id) {

      const timestamp = event.timestamp ?? Date.now()

      setMessages(prev => {

        if (prev.some(m => m.id === event.id)) {
          return prev.map(m =>
            m.id === event.id
              ? { ...m, status: STATUS.SENT, timestamp }
              : m
          )
        }

        return [...prev, {
          id: event.id,
          sender: event.sender,
          content: event.content ?? "",
          timestamp,
          status: STATUS.SENT
        }]
      })

      upsertMessage(roomId, {
        sender: event.sender,
        content: event.content ?? "",
        timestamp,
        isMine: sender === current
      })

      if (sender !== current) {
        setTypingUsers(prev => prev.filter(u => u !== sender))

        if (document.visibilityState === "visible") {
          socket.sendDelivered(roomId, event.id)
        }
      }
    }

    /* ===== DELIVERY ===== */

    if (event.type === "DELIVERED" && event.messageId) {
      setMessages(prev =>
        prev.map(m =>
          m.id === event.messageId
            ? { ...m, status: STATUS.DELIVERED }
            : m
        )
      )
    }

    /* ===== SEEN ===== */

    if (event.type === "SEEN" && event.messageId) {
      setMessages(prev =>
        prev.map(m =>
          m.id === event.messageId
            ? { ...m, status: STATUS.SEEN }
            : m
        )
      )
    }

    /* ===== TYPING ===== */

    if (event.type === "TYPING" && sender !== current) {

      setTypingUsers(prev => [...new Set([...prev, sender])])
      setTypingStore(roomId, true)

      clearTimeout(typingTimeouts.current[sender])

      typingTimeouts.current[sender] = setTimeout(() => {
        setTypingUsers(prev => prev.filter(u => u !== sender))
        setTypingStore(roomId, false)
      }, 1500)
    }

    if (event.type === "STOP_TYPING") {
      setTypingUsers(prev => prev.filter(u => u !== sender))
      setTypingStore(roomId, false)
    }

    /* ===== END ===== */

    if (event.type === "SKIP" || event.type === "END") {
      setStatus("closed")
      setSystemMessage("User left the chat")
      setTypingUsers([])
    }

  }, [roomId, socket, upsertMessage, setTypingStore])

  /* ================= SUBSCRIBE ================= */

  useEffect(() => {
    if (!socket) return
    return socket.subscribe(`/topic/chat/${roomId}`, handleEvent)
  }, [socket, roomId, handleEvent])

  /* ================= SEEN ================= */

  useEffect(() => {

    if (!socket || document.visibilityState !== "visible") return

    const current = usernameRef.current

    messages.forEach(msg => {

      if (msg.sender === current) return
      if (msg.status === STATUS.SEEN) return
      if (seenSet.current.has(msg.id)) return

      seenSet.current.add(msg.id)

      socket.sendSeen(roomId, {
        messageId: msg.id,
        timestamp: Date.now()
      })
    })

  }, [messages, socket, roomId])

  /* ================= SEND ================= */

  const send = (text: string) => {

    if (!socket || !text.trim() || status !== "active") return

    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      sender: usernameRef.current,
      content: text.trim(),
      timestamp: Date.now(),
      status: STATUS.SENDING
    }

    setMessages(prev => [...prev, msg])

    socket.sendMessage(roomId, {
      id: msg.id,
      content: msg.content
    })
  }

  /* ================= TYPING ================= */

  const typing = () => {

    if (!socket || status !== "active") return

    socket.sendTyping(roomId)

    if (stopTypingTimeout.current) {
      clearTimeout(stopTypingTimeout.current)
    }

    stopTypingTimeout.current = setTimeout(() => {
      socket.sendStopTyping(roomId)
    }, 1200)
  }

  /* ================= ACTIONS ================= */

  const startNew = () => {
    setStatus("matching")
    setSystemMessage("Searching for someone...")
    setMessages([])
    startChat()
  }

  const skip = () => {
    if (!socket) return
    setStatus("matching")
    setSystemMessage("Searching new user...")
    setMessages([])
    socket.sendSkip(roomId)
    setTimeout(startChat, 300)
  }

  const end = () => {
    socket?.sendEnd(roomId)
    router.replace("/chat")
  }

  /* ================= UI ================= */

  return (
    <ChatPanel>

      <ChatHeader
        typingUsers={typingUsers}
        currentUser={usernameRef.current}
        online={online}
        lastSeen={lastSeen}
        onBack={() => router.replace("/chat")}
        onSkip={skip}
        onEnd={end}
      />

      {status === "matching" && (
        <div className="text-center py-3 text-blue-500 animate-pulse">
          {systemMessage}
        </div>
      )}

      <ChatMessages messages={messages} username={usernameRef.current} />

      {status === "closed" && (
        <div className="text-center py-4 text-gray-500">
          <p>{systemMessage}</p>
          <button
            onClick={startNew}
            className="mt-3 px-5 py-2 bg-blue-500 text-white rounded-full"
          >
            Start New Chat
          </button>
        </div>
      )}

      <ChatInput
        disabled={status !== "active"}
        onSend={send}
        onTyping={typing}
      />

    </ChatPanel>
  )
}