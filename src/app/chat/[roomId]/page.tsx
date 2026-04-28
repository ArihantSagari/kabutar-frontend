"use client"

import { use, useEffect } from "react"
import ChatRoom from "@/components/chat/ChatRoom"
import { useChatMatch } from "@/hooks/useChatMatch"

export default function ChatPage({
 params
}:{
 params: Promise<{ roomId:string }>
}){

 const { roomId } = use(params)

 const setRoomId = useChatMatch(s => s.setRoomId)

 /* ------------------------------------------------ */
 /* SYNC ROOM STATE                                  */
 /* ------------------------------------------------ */

 useEffect(()=>{

  setRoomId(roomId)

  return ()=>{
   setRoomId(null)
  }

 },[roomId,setRoomId])

 return <ChatRoom roomId={roomId} />

}
