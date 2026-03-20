"use client"

export default function ChatPanel({
 children
}:{
 children: React.ReactNode
}){

 return(

  <div
   className="
   relative
   flex
   flex-col
   h-dvh
   w-full
   min-h-0
   overflow-hidden
   bg-[#efeae2]
   dark:bg-[#0f141a]
   "
  >

   {/* CHAT WALLPAPER */}

   <div
    className="
    absolute
    inset-0
    z-0
    opacity-20
    bg-[url('/chat-bg.png')]
    bg-repeat
    bg-center
    pointer-events-none
    select-none
    "
   />



   {/* CONTENT LAYER */}

   <div
    className="
    relative
    z-10
    flex
    flex-col
    h-full
    min-h-0
    "
   >

    {children}

   </div>

  </div>

 )

}