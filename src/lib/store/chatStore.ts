"use client"

import { create } from "zustand"

/* ================= TYPES ================= */

export interface ChatMessage {
  id: string
  sender: string
  content: string
  timestamp: number
  status?: string
}

export interface ChatItem {
  id: string
  name: string
  lastMessage?: string
  unread: number
  timestamp?: number
  isTyping?: boolean
  online?: boolean
}

type ChatStore = {
  chats: ChatItem[]
  messages: Record<string, ChatMessage[]>

  addChat: (roomId: string) => void

  setMessages: (roomId: string, msgs: ChatMessage[]) => void
  addMessage: (roomId: string, msg: ChatMessage) => void

  upsertMessage: (
    roomId: string,
    data: {
      sender: string
      content: string
      timestamp: number
      isMine: boolean
    }
  ) => void

  setTyping: (roomId: string, typing: boolean) => void

  reset: () => void
}

/* ================= STORE ================= */

export const useChatStore = create<ChatStore>((set) => ({

  /* ================= STATE ================= */

  chats: [],
  messages: {},

  /* ================= ADD CHAT ================= */

  addChat: (roomId: string) =>
    set(() => ({
      chats: [
        {
          id: roomId,
          name: "Anonymous",
          unread: 0,
          lastMessage: "",
          timestamp: Date.now(),
          online: true,
          isTyping: false
        }
      ]
    })),

  /* ================= SET FULL HISTORY ================= */

  setMessages: (roomId, msgs) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [roomId]: msgs
      }
    })),

  /* ================= ADD SINGLE MESSAGE ================= */

  addMessage: (roomId, msg) =>
    set((state) => {
      const prev = state.messages[roomId] || []

      return {
        messages: {
          ...state.messages,
          [roomId]: [...prev, msg]
        }
      }
    }),

  /* ================= SIDEBAR UPDATE ================= */

  upsertMessage: (roomId, data) =>
    set((state) => {
      const existing = state.chats[0]

      const updated: ChatItem = {
        id: roomId,
        name: "Anonymous",
        lastMessage: data.content,
        timestamp: data.timestamp,
        unread: data.isMine ? 0 : (existing?.unread ?? 0) + 1,
        online: true,
        isTyping: false
      }

      return {
        chats: [updated]
      }
    }),

  /* ================= TYPING ================= */

  setTyping: (_, typing) =>
    set((state) => {
      if (!state.chats.length) return state

      return {
        chats: [
          {
            ...state.chats[0],
            isTyping: typing
          }
        ]
      }
    }),

  /* ================= RESET (IMPORTANT FOR PROD) ================= */

  reset: () =>
    set({
      chats: [],
      messages: {}
    })

}))