"use client"

import { useEffect, useState, useRef, useCallback } from "react"

const quotes = [
 "The best conversations start with a simple hello.",
 "Every stranger is a friend waiting to happen.",
 "Messages connect hearts across the world.",
 "Your next great conversation is one message away.",
 "Talk. Share. Connect.",
 "Words have the power to bring people together.",
 "Great friendships begin with a single message.",
 "Start a conversation and see where it leads.",
 "Every chat is a new story.",
 "Meet new minds. Share new ideas."
]

export default function ChatEmptyState(){

 const [index,setIndex] = useState(0)
 const [fade,setFade] = useState(true)

 const intervalRef = useRef<NodeJS.Timeout | null>(null)
 const timeoutRef = useRef<NodeJS.Timeout | null>(null)

 /* ------------------------------------------------ */
 /* ROTATING QUOTES                                  */
 /* ------------------------------------------------ */

 const rotateQuote = useCallback(()=>{

  setFade(false)

  timeoutRef.current = setTimeout(()=>{

   setIndex(prev => (prev + 1) % quotes.length)
   setFade(true)

  },200)

 },[])

 useEffect(()=>{

  intervalRef.current = setInterval(rotateQuote,3500)

  return ()=>{

   if(intervalRef.current) clearInterval(intervalRef.current)
   if(timeoutRef.current) clearTimeout(timeoutRef.current)

  }

 },[rotateQuote])

 /* ------------------------------------------------ */
 /* UI                                               */
 /* ------------------------------------------------ */

 return(

  <div
   className="
   flex flex-col
   items-center justify-center
   h-full w-full
   text-center
   px-6 md:px-10
   "
  >

   {/* APP TITLE */}

   <div className="mb-6">

    <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
     Kabutar
    </h2>

    <p className="text-sm text-gray-500 mt-1">
     Anonymous conversations made simple
    </p>

   </div>

   {/* QUOTE */}

   <p
    className={`
    text-gray-500
    text-base md:text-lg
    max-w-md
    leading-relaxed
    transition-all duration-300 ease-out
    ${fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
    `}
   >
    {quotes[index]}
   </p>

  </div>

 )
}