"use client"

import {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback
} from "react"

import {
  Menu,
  Search,
  MessageSquarePlus,
  X,
  Bell,
  ShieldCheck
} from "lucide-react"

import { useShallow } from "zustand/react/shallow"

import MenuDrawer from "./MenuDrawer"
import { useStartChat } from "@/hooks/useStartChat"
import { useChatMatch } from "@/hooks/useChatMatch"
import { useChatStore } from "@/lib/store/chatStore"
import { useRouter } from "next/navigation"


type Tab = "all" | "unread" | "community"

interface Props {
  onSelectChat?: (id: string) => void
}

export default function ChatSidebar({ onSelectChat }: Props) {

  /* ================= STORE ================= */

  const chats = useChatStore(useShallow(s => s.chats))
  const { startChat, status } = useStartChat()

  const roomId = useChatMatch(s => s.roomId)
  const setRoomId = useChatMatch(s => s.setRoomId)
const router = useRouter()
  /* ================= STATE ================= */

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [tab, setTab] = useState<Tab>("all")

  const inputRef = useRef<HTMLInputElement>(null)

  /* ================= SORT ================= */

  const sortedChats = useMemo(() => {
    return [...chats].sort(
      (a, b) => (b.timestamp || 0) - (a.timestamp || 0)
    )
  }, [chats])

  /* ================= FILTER ================= */

  const filteredChats = useMemo(() => {

    let list = sortedChats

    if (tab === "unread") {
      list = list.filter(c => c.unread > 0)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(c =>
        c.name.toLowerCase().includes(q)
      )
    }

    return list

  }, [sortedChats, tab, search])

  /* ================= FOCUS ================= */

  useEffect(() => {
    if (!searchOpen) return
    requestAnimationFrame(() => inputRef.current?.focus())
  }, [searchOpen])

  /* ================= SELECT CHAT ================= */

  const handleSelect = useCallback((id: string) => {

  if (id === roomId) return

  // update state (optional but good)
  setRoomId(id)

  // 🔥 MUST: navigate
  router.push(`/chat/${id}`)

  onSelectChat?.(id)

}, [roomId, setRoomId, router, onSelectChat])

  /* ================= TIME ================= */

  const formatTime = (ts?: number) => {
    if (!ts) return ""

    const d = new Date(ts)

    return d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  /* ================= PREVIEW ================= */

  const renderPreview = (chat: any) => {

    if (chat.isTyping) {
      return (
        <span className="text-blue-500 italic">
          typing...
        </span>
      )
    }

    if (!chat.lastMessage) {
      return (
        <span className="text-gray-400">
          Start chatting
        </span>
      )
    }

    return (
      <span className="truncate">
        {chat.isMine && (
          <span className="text-gray-400">You: </span>
        )}
        {chat.lastMessage}
      </span>
    )
  }

  /* ================= UI ================= */

  return (
    <>
      <aside className="flex flex-col h-dvh w-full md:w-[360px] bg-white border-r">

        {/* HEADER */}
        <div className="flex items-center gap-3 px-4 py-3 border-b">

          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100 active:scale-95 transition"
          >
            <Menu size={20}/>
          </button>

          {!searchOpen ? (
            <button
              onClick={() => setSearchOpen(true)}
              className="flex-1 bg-gray-100 px-3 py-2 rounded-lg text-sm text-gray-500 flex items-center gap-2"
            >
              <Search size={16}/> Search
            </button>
          ) : (
            <div className="flex items-center gap-2 flex-1 bg-gray-100 px-3 py-2 rounded-lg">
              <input
                ref={inputRef}
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent outline-none text-sm flex-1"
                placeholder="Search"
              />
              <X
                size={16}
                className="cursor-pointer"
                onClick={() => {
                  setSearch("")
                  setSearchOpen(false)
                }}
              />
            </div>
          )}

        </div>

        {/* START CHAT */}
        <div className="px-4 py-3 border-b">
          <button
            onClick={startChat}
            className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white py-2.5 rounded-lg font-medium hover:bg-blue-600 active:scale-95 transition"
          >
            <MessageSquarePlus size={18}/>

            {status === "connecting" && "Connecting..."}
            {status === "waiting" && "Finding match..."}
            {status === "idle" && "Start Chat"}
            {status === "matched" && "Matched"}
          </button>
        </div>

        {/* TABS */}
        <div className="flex border-b text-sm font-medium">
          {["all","unread","community"].map(t => (
            <button
              key={t}
              onClick={() => setTab(t as Tab)}
              className={`flex-1 py-2 capitalize transition ${
                tab === t
                  ? "text-blue-500 border-b-2 border-blue-500"
                  : "text-gray-500"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto">

          {/* COMMUNITY */}
          {tab === "community" && (
            <div className="p-4 space-y-4">

              <div className="p-4 rounded-xl bg-blue-50 flex gap-3">
                <Bell className="text-blue-500"/>
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-sm text-gray-500">
                    Stay updated
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-green-50 flex gap-3">
                <ShieldCheck className="text-green-500"/>
                <div>
                  <p className="font-medium">Verify your account</p>
                  <button className="mt-2 px-3 py-1 bg-green-500 text-white rounded-lg text-sm">
                    Verify
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* CHAT LIST */}
          {tab !== "community" && (

            filteredChats.length === 0 ? (
              <div className="p-6 text-center text-gray-400">
                No chats yet
              </div>
            ) : (

              filteredChats.map(chat => {

                const active = chat.id === roomId

                return (
                  <div
                    key={chat.id}
                    onClick={() => handleSelect(chat.id)}
                    className={`flex items-center gap-3 px-4 py-3 border-b cursor-pointer transition
                      ${active ? "bg-blue-50" : "hover:bg-gray-100"}
                    `}
                  >

                    {/* AVATAR */}
                    <div className="relative">
                      <div className="w-11 h-11 rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold">
                        {chat.name.charAt(0).toUpperCase()}
                      </div>

                      {chat.online && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"/>
                      )}
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 min-w-0">

                      <div className="flex justify-between">
                        <span className="font-semibold truncate">
                          {chat.name}
                        </span>

                        <span className="text-xs text-gray-400">
                          {formatTime(chat.timestamp)}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">

                        <div className="text-sm text-gray-500 truncate">
                          {renderPreview(chat)}
                        </div>

                        {!active && chat.unread > 0 && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-[2px] rounded-full">
                            {chat.unread}
                          </span>
                        )}

                      </div>

                    </div>

                  </div>
                )
              })

            )
          )}

        </div>

      </aside>

      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  )
}