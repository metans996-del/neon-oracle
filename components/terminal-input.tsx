"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import { Loader2, Terminal, Send } from "lucide-react"

interface TerminalInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
  disabled: boolean
}

export function TerminalInput({ value, onChange, onSubmit, isLoading, disabled }: TerminalInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus()
    }
  }, [disabled])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading && value.trim()) {
      onSubmit()
    }
  }

  return (
    <motion.div
      className="max-w-2xl mx-auto mb-16"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      {/* Terminal Window */}
      <div
        className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
          isFocused ? "shadow-[0_0_50px_rgba(0,243,255,0.3)]" : ""
        }`}
      >
        {/* Glassmorphism background */}
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl" />

        {/* Border glow */}
        <div
          className={`absolute inset-0 rounded-lg border transition-all duration-300 ${
            isFocused ? "border-[#00f3ff]/70 shadow-[inset_0_0_20px_rgba(0,243,255,0.1)]" : "border-[#bf00ff]/30"
          }`}
        />

        {/* Terminal header */}
        <div className="relative flex items-center gap-2 px-4 py-2 border-b border-[#bf00ff]/30">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#bf00ff]/60" />
            <div className="w-3 h-3 rounded-full bg-[#ffd700]/60" />
            <div className="w-3 h-3 rounded-full bg-[#00f3ff]/60" />
          </div>
          <span className="ml-2 text-xs font-mono text-[#00f3ff]/50 uppercase tracking-wider">oracle_terminal.exe</span>
        </div>

        {/* Input area */}
        <div className="relative p-4">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-[#bf00ff] shrink-0" />
            <span className="text-[#00f3ff] font-mono">{">"}</span>
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              disabled={isLoading || disabled}
              placeholder="Ask the Oracle your question..."
              className="flex-1 bg-transparent font-mono text-[#00f3ff] placeholder:text-[#00f3ff]/30 outline-none disabled:opacity-50"
            />
            <button
              onClick={onSubmit}
              disabled={isLoading || !value.trim() || disabled}
              className="group relative p-2 rounded border border-[#bf00ff]/50 hover:border-[#bf00ff] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-[0_0_20px_rgba(191,0,255,0.4)]"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 text-[#bf00ff] animate-spin" />
              ) : (
                <Send className="w-5 h-5 text-[#bf00ff] group-hover:text-[#00f3ff] transition-colors" />
              )}
            </button>
          </div>

          {/* Cursor blink effect */}
          {isFocused && !value && (
            <motion.div
              className="absolute left-[88px] top-1/2 -translate-y-1/2 w-2.5 h-5 bg-[#00f3ff]"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
            />
          )}
        </div>
      </div>

      {/* Status text */}
      <motion.p
        className="text-center mt-4 text-xs font-mono text-[#bf00ff]/50 tracking-wider"
        animate={isLoading ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.5 }}
        transition={isLoading ? { duration: 1.5, repeat: Number.POSITIVE_INFINITY } : {}}
      >
        {isLoading ? "[ CONNECTING TO THE DIGITAL ETHER... ]" : "[ NEURAL LINK READY ]"}
      </motion.p>
    </motion.div>
  )
}
