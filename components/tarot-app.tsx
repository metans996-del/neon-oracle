"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HeroSection } from "./hero-section"
import { TerminalInput } from "./terminal-input"
import { TarotCards } from "./tarot-cards"
import { ReadingInterpretation } from "./reading-interpretation"
import { ScanlineOverlay } from "./scanline-overlay"

export interface TarotCard {
  name: string
  position: string
  meaning: string
  icon: string
}

export interface TarotReading {
  cards: TarotCard[]
  interpretation: string
}

export async function fetchTarotReading(question: string): Promise<TarotReading> {
  const response = await fetch("/api/tarot", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  return response.json()
}

export function TarotApp() {
  const [question, setQuestion] = useState("")
  const [reading, setReading] = useState<TarotReading | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showCards, setShowCards] = useState(false)

  const handleSubmit = async () => {
    if (!question.trim()) return

    setIsLoading(true)
    setShowCards(false)
    setReading(null)

    try {
      const result = await fetchTarotReading(question)
      setReading(result)
      setShowCards(true)
    } catch (error) {
      console.error("Error fetching reading:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setQuestion("")
    setReading(null)
    setShowCards(false)
  }

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <ScanlineOverlay />

      {/* Ambient background glow effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#bf00ff]/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00f3ff]/20 rounded-full blur-[150px] animate-pulse delay-1000" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        <HeroSection />

        <TerminalInput
          value={question}
          onChange={setQuestion}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          disabled={showCards}
        />

        <AnimatePresence mode="wait">
          {showCards && reading && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <TarotCards cards={reading.cards} />
              <ReadingInterpretation text={reading.interpretation} />

              <motion.div
                className="flex justify-center mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                <button
                  onClick={handleReset}
                  className="group relative px-8 py-3 font-mono text-sm uppercase tracking-wider text-[#00f3ff] border border-[#00f3ff]/50 rounded bg-black/50 backdrop-blur-sm hover:bg-[#00f3ff]/10 hover:border-[#00f3ff] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,243,255,0.3)]"
                >
                  <span className="relative z-10">[ Ask Another Question ]</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#bf00ff]/0 via-[#00f3ff]/10 to-[#bf00ff]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
