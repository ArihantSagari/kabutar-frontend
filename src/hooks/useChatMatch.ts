import { create } from "zustand"

type ChatStatus =
 | "idle"
 | "connecting"
 | "waiting"
 | "matched"
 | "error"

type ChatMatchState = {
 roomId: string | null
 status: ChatStatus
 setRoomId: (id: string | null) => void
 setStatus: (status: ChatStatus) => void
}

export const useChatMatch = create<ChatMatchState>((set)=>({

 roomId: null,
 status: "idle",

 setRoomId: (roomId)=>set({ roomId }),

 setStatus: (status)=>set({ status })

}))