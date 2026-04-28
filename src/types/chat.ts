/* ================= STATUS ================= */

export const STATUS = {
  SENDING: "sending",
  SENT: "sent",
  DELIVERED: "delivered",
  SEEN: "seen"
} as const

export type MessageStatus =
  typeof STATUS[keyof typeof STATUS]

/* ================= MESSAGE ================= */

export interface ChatMessage {
  id: string
  sender: string
  content: string
  timestamp: number
  status: MessageStatus
}

/* ================= EVENT TYPES ================= */

export type ChatEventType =
  | "MESSAGE"
  | "TYPING"
  | "STOP_TYPING"
  | "DELIVERED"
  | "SEEN"
  | "SKIP"
  | "END"
  | "JOIN"

/* ================= BASE EVENT ================= */

interface BaseEvent {
  type: ChatEventType
  roomId: string   // ✅ CRITICAL (FIXED)
  sender: string
  timestamp?: number
}

/* ================= SPECIFIC EVENTS ================= */

export interface MessageEvent extends BaseEvent {
  type: "MESSAGE"
  id: string              // ✅ REQUIRED
  content: string         // ✅ REQUIRED
}

export interface TypingEvent extends BaseEvent {
  type: "TYPING"
}

export interface StopTypingEvent extends BaseEvent {
  type: "STOP_TYPING"
}

export interface DeliveredEvent extends BaseEvent {
  type: "DELIVERED"
  messageId: string       // ✅ REQUIRED
}

export interface SeenEvent extends BaseEvent {
  type: "SEEN"
  messageId: string       // ✅ REQUIRED
}

export interface SkipEvent extends BaseEvent {
  type: "SKIP"
}

export interface EndEvent extends BaseEvent {
  type: "END"
}

export interface JoinEvent extends BaseEvent {
  type: "JOIN"
}

/* ================= UNION ================= */

export type ChatEvent =
  | MessageEvent
  | TypingEvent
  | StopTypingEvent
  | DeliveredEvent
  | SeenEvent
  | SkipEvent
  | EndEvent
  | JoinEvent