"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import { Cpu, Zap, Star, Eye, Moon, Sun, Hexagon } from "lucide-react"
import type { TarotCard } from "./tarot-app"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  zap: Zap,
  star: Star,
  eye: Eye,
  moon: Moon,
  sun: Sun,
  hexagon: Hexagon,
}

interface TarotCardsProps {
  cards: TarotCard[]
}

export function TarotCards({ cards }: TarotCardsProps) {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-8 mb-12">
      {cards.map((card, index) => (
        <TarotCardComponent key={index} card={card} index={index} />
      ))}
    </div>
  )
}

function TarotCardComponent({ card, index }: { card: TarotCard; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const Icon = iconMap[card.icon] || Hexagon

  // Auto-flip with staggered delay
  useState(() => {
    const timer = setTimeout(
      () => {
        setIsFlipped(true)
      },
      500 + index * 400,
    )
    return () => clearTimeout(timer)
  })

  return (
    <motion.div
      className="perspective-1000"
      initial={{ opacity: 0, y: 100, rotateX: -30 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
    >
      {/* Position label */}
      <motion.p
        className="text-center mb-3 font-mono text-sm uppercase tracking-[0.3em]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.2 + 0.3 }}
      >
        <span className="text-[#ffd700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">{card.position}</span>
      </motion.p>

      {/* Card container with 3D flip */}
      <motion.div
        className="relative w-48 h-72 md:w-56 md:h-80 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Card Back */}
        <div className="absolute inset-0 rounded-xl overflow-hidden" style={{ backfaceVisibility: "hidden" }}>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900" />

          {/* Geometric pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-32 h-32">
              {/* Rotating hexagons */}
              {[0, 60, 120].map((rotation) => (
                <motion.div
                  key={rotation}
                  className="absolute inset-0 border-2 border-[#bf00ff]/40"
                  style={{
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                    transform: `rotate(${rotation}deg)`,
                  }}
                  animate={{ rotate: rotation + 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
              ))}

              {/* Center eye */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Eye className="w-8 h-8 text-[#00f3ff]" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Pulsing border */}
          <motion.div
            className="absolute inset-0 rounded-xl border-2 border-[#bf00ff]"
            animate={{
              boxShadow: [
                "0 0 20px rgba(191,0,255,0.3)",
                "0 0 40px rgba(191,0,255,0.6)",
                "0 0 20px rgba(191,0,255,0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>

        {/* Card Front */}
        <div
          className="absolute inset-0 rounded-xl overflow-hidden"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#1a0a2a] to-[#0a1a2a]" />

          {/* Holographic shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#bf00ff]/20 via-transparent to-[#00f3ff]/20"
            animate={{
              background: [
                "linear-gradient(135deg, rgba(191,0,255,0.2) 0%, transparent 50%, rgba(0,243,255,0.2) 100%)",
                "linear-gradient(135deg, rgba(0,243,255,0.2) 0%, transparent 50%, rgba(191,0,255,0.2) 100%)",
                "linear-gradient(135deg, rgba(191,0,255,0.2) 0%, transparent 50%, rgba(0,243,255,0.2) 100%)",
              ],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          />

          {/* Content */}
          <div className="relative h-full flex flex-col items-center justify-between p-6">
            {/* Top decoration */}
            <div className="w-full flex justify-center">
              <div className="w-16 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent rounded" />
            </div>

            {/* Icon */}
            <div className="relative">
              <motion.div
                animate={{
                  filter: [
                    "drop-shadow(0 0 10px #00f3ff)",
                    "drop-shadow(0 0 30px #00f3ff)",
                    "drop-shadow(0 0 10px #00f3ff)",
                  ],
                }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <Icon className="w-16 h-16 md:w-20 md:h-20 text-[#00f3ff]" />
              </motion.div>

              {/* Icon glow ring */}
              <motion.div
                className="absolute inset-0 -m-4 rounded-full border border-[#00f3ff]/30"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </div>

            {/* Card name & meaning */}
            <div className="text-center">
              <h3 className="font-serif text-lg md:text-xl text-[#ffd700] mb-2 tracking-wide drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
                {card.name}
              </h3>
              <p className="font-mono text-xs text-[#00f3ff]/70 leading-relaxed">{card.meaning}</p>
            </div>

            {/* Bottom decoration */}
            <div className="w-full flex justify-center">
              <div className="w-16 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent rounded" />
            </div>
          </div>

          {/* Border glow */}
          <div className="absolute inset-0 rounded-xl border border-[#00f3ff]/50 shadow-[inset_0_0_30px_rgba(0,243,255,0.1)]" />
        </div>
      </motion.div>

      {/* Click hint */}
      <motion.p
        className="text-center mt-3 text-xs font-mono text-[#00f3ff]/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.2 + 1 }}
      >
        [ click to flip ]
      </motion.p>
    </motion.div>
  )
}
