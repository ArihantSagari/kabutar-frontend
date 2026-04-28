"use client"

import ChatSidebar from "@/components/chat/ChatSidebar"
import ChatEmptyState from "@/components/chat/ChatEmptyState"
import { useChatMatch } from "@/hooks/useChatMatch"

export default function ChatLayout({
 children
}:{
 children:React.ReactNode
}){

 const roomId = useChatMatch(s => s.roomId)

 return(

  <div
   className="
   flex
   h-dvh
   w-full
   overflow-hidden
   bg-white
   "
  >

   {/* SIDEBAR */}

   <div
    className={`
    flex flex-col
    w-full
    md:w-[360px]
    shrink-0
    bg-white
    border-r border-gray-200

    ${roomId ? "hidden md:flex" : "flex"}
    `}
   >

    <ChatSidebar/>

   </div>



   {/* CHAT PANEL */}

   <div
    className={`
    flex flex-col
    flex-1
    min-w-0
    bg-[#efeae2]

    ${roomId ? "flex" : "hidden md:flex"}
    `}
   >

    {roomId ? children : <ChatEmptyState/>}

   </div>

  </div>

 )
}