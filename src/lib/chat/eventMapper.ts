/* ================================================
   CHAT EVENT TYPES (Socket Events)
================================================ */

export type ChatEventType =
  | "MESSAGE"
  | "TYPING"
  | "DELIVERED"
  | "SEEN"
  | "SKIP"
  | "END"

export interface ChatEvent {
  id: string
  type: ChatEventType
  roomId: string
  sender: string
  timestamp: number
  content?: string
  messageId?: string
}


/* ================================================
   CHAT MESSAGE (UI Message)
================================================ */

export type MessageStatus =
  | "sending"
  | "sent"
  | "delivered"
  | "seen"

export interface ChatMessage {
  id: string
  sender: string
  content: string
  timestamp: number
  status?: MessageStatus
}