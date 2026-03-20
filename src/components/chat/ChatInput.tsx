"use client"

import { Send, Smile } from "lucide-react"
import EmojiPicker, { EmojiClickData } from "emoji-picker-react"

import { useState, useRef, useEffect } from "react"

type Props = {
  onSend: (text: string) => void
  onTyping?: () => void
  disabled?: boolean
  placeholder?: string
}

export default function ChatInput({
  onSend,
  onTyping,
  disabled = false,
  placeholder
}: Props) {

  const [text, setText] = useState("")
  const [showEmoji, setShowEmoji] = useState(false)

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const emojiRef = useRef<HTMLDivElement>(null)

  const typingTimeout = useRef<NodeJS.Timeout | null>(null)

  /* ================= AUTO RESIZE ================= */

  const autoResize = () => {
    const el = textareaRef.current
    if (!el) return

    el.style.height = "auto"
    el.style.height = el.scrollHeight + "px"
  }

  /* ================= SEND ================= */

  const send = () => {

    const value = text.trim()

    if (!value || disabled) return

    onSend(value)

    setText("")

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.focus()
    }
  }

  /* ================= KEYBOARD ================= */

  const handleKeyDown = (e: React.KeyboardEvent) => {

    // Enter → send
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  /* ================= CHANGE ================= */

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {

    const value = e.target.value
    setText(value)
    autoResize()

    if (!onTyping) return

    onTyping()

    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current)
    }

    typingTimeout.current = setTimeout(() => {
      // parent handles stop typing
    }, 1200)
  }

  /* ================= EMOJI ================= */

  const onEmojiClick = (emoji: EmojiClickData) => {
    setText(prev => prev + emoji.emoji)
    textareaRef.current?.focus()
  }

  /* ================= OUTSIDE CLICK ================= */

  useEffect(() => {

    const handleClick = (e: MouseEvent) => {
      if (
        emojiRef.current &&
        !emojiRef.current.contains(e.target as Node)
      ) {
        setShowEmoji(false)
      }
    }

    document.addEventListener("mousedown", handleClick)

    return () => {
      document.removeEventListener("mousedown", handleClick)
    }

  }, [])

  /* ================= AUTO FOCUS ================= */

  useEffect(() => {
    if (!disabled) {
      textareaRef.current?.focus()
    } else {
      setShowEmoji(false)
    }
  }, [disabled])

  /* ================= UI ================= */

  return (
    <div className="relative">

      {/* EMOJI PICKER */}
      {showEmoji && !disabled && (
        <div
          ref={emojiRef}
          className="
            fixed bottom-16 left-1/2 -translate-x-1/2 z-50
            w-[95vw] max-w-[380px]
            md:absolute md:left-2 md:bottom-14 md:translate-x-0 md:w-[340px]
            shadow-xl rounded-xl overflow-hidden
          "
        >
          <EmojiPicker
            onEmojiClick={onEmojiClick}
            width="100%"
            height={380}
            lazyLoadEmojis
            skinTonesDisabled
          />
        </div>
      )}

      {/* INPUT BAR */}
      <div className="flex items-end gap-2 px-3 py-2 bg-white border-t border-[#e6e6e6]">

        {/* INPUT BOX */}
        <div className="flex items-end flex-1 gap-2 bg-[#f4f4f5] rounded-2xl px-3 py-2">

          {/* EMOJI BUTTON */}
          <button
            onClick={() => setShowEmoji(prev => !prev)}
            disabled={disabled}
            className="p-1 text-gray-500 hover:text-gray-700 transition disabled:opacity-40"
          >
            <Smile size={20} />
          </button>

          {/* TEXTAREA */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            disabled={disabled}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={
              disabled
                ? "Chat closed"
                : placeholder || "Write a message"
            }
            className="
              flex-1
              resize-none
              max-h-32
              overflow-y-auto
              bg-transparent
              text-[15px]
              placeholder-[#8e8e93]
              outline-none
              disabled:opacity-60
            "
          />
        </div>

        {/* SEND BUTTON */}
        <button
          onClick={send}
          disabled={!text.trim() || disabled}
          className="
            w-10 h-10 flex items-center justify-center
            rounded-full bg-[#3390ec] text-white
            hover:bg-[#2f80d1] transition
            disabled:opacity-40
          "
        >
          <Send size={20} />
        </button>

      </div>
    </div>
  )
}