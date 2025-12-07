"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Sparkles } from "lucide-react"

interface ReadingInterpretationProps {
  text: string
}

export function ReadingInterpretation({ text }: ReadingInterpretationProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  // Typewriter effect
  useEffect(() => {
    let index = 0
    setDisplayedText("")
    setIsComplete(false)

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        index++
      } else {
        setIsComplete(true)
        clearInterval(interval)
      }
    }, 20) // Adjust speed here

    return () => clearInterval(interval)
  }, [text])

  return (
    <motion.div
      className="max-w-3xl mx-auto mt-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="h-px flex-1 max-w-20 bg-gradient-to-r from-transparent to-[#bf00ff]/50" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Sparkles className="w-5 h-5 text-[#ffd700]" />
        </motion.div>
        <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-[#bf00ff]">Oracle Transmission</h2>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Sparkles className="w-5 h-5 text-[#ffd700]" />
        </motion.div>
        <div className="h-px flex-1 max-w-20 bg-gradient-to-l from-transparent to-[#bf00ff]/50" />
      </div>

      {/* Glassmorphism container */}
      <div className="relative rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl" />
        <div className="absolute inset-0 rounded-xl border border-[#bf00ff]/30" />

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00f3ff]/50 rounded-tl-xl" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00f3ff]/50 rounded-tr-xl" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#00f3ff]/50 rounded-bl-xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00f3ff]/50 rounded-br-xl" />

        {/* Content */}
        <div className="relative p-6 md:p-8">
          <p className="font-mono text-sm md:text-base leading-relaxed text-[#00f3ff]/90 whitespace-pre-wrap">
            {displayedText}
            {!isComplete && (
              <motion.span
                className="inline-block w-2 h-4 ml-1 bg-[#00f3ff]"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
              />
            )}
          </p>
        </div>
      </div>

      {/* Signal strength indicator */}
      <motion.div
        className="flex items-center justify-center gap-2 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isComplete ? 1 : 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-xs font-mono text-[#00f3ff]/50">
          {isComplete ? "[ TRANSMISSION COMPLETE ]" : "[ RECEIVING DATA... ]"}
        </span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-3 bg-[#00f3ff]"
              animate={isComplete ? { opacity: 0.8 } : { opacity: [0.2, 1, 0.2] }}
              transition={isComplete ? {} : { duration: 0.5, repeat: Number.POSITIVE_INFINITY, delay: i * 0.1 }}
              style={{ height: `${8 + i * 2}px` }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
