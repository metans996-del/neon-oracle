"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [glitchActive, setGlitchActive] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true)
      setTimeout(() => setGlitchActive(false), 200)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="text-center mb-12 md:mb-20"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Main Title */}
      <div className="relative inline-block">
        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider ${
            glitchActive ? "animate-glitch" : ""
          }`}
        >
          <span className="relative">
            {/* Base text */}
            <span className="relative z-10 bg-gradient-to-r from-[#bf00ff] via-[#00f3ff] to-[#bf00ff] bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient">
              NEON ORACLE
            </span>

            {/* Glow layers */}
            <span className="absolute inset-0 bg-gradient-to-r from-[#bf00ff] via-[#00f3ff] to-[#bf00ff] bg-clip-text text-transparent blur-sm opacity-70 bg-[length:200%_100%] animate-gradient">
              NEON ORACLE
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#bf00ff] via-[#00f3ff] to-[#bf00ff] bg-clip-text text-transparent blur-lg opacity-50 bg-[length:200%_100%] animate-gradient">
              NEON ORACLE
            </span>

            {/* Glitch layers */}
            {glitchActive && (
              <>
                <span className="absolute inset-0 text-[#00f3ff] opacity-70 translate-x-[2px] translate-y-[-2px]">
                  NEON ORACLE
                </span>
                <span className="absolute inset-0 text-[#bf00ff] opacity-70 translate-x-[-2px] translate-y-[2px]">
                  NEON ORACLE
                </span>
              </>
            )}
          </span>
        </h1>

        {/* Decorative lines */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-16 bg-gradient-to-b from-transparent via-[#bf00ff] to-transparent opacity-60" />
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-2 h-16 bg-gradient-to-b from-transparent via-[#00f3ff] to-transparent opacity-60" />
      </div>

      {/* Subtitle */}
      <motion.p
        className="mt-6 text-lg md:text-xl font-mono text-[#00f3ff]/70 tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <span className="text-[#bf00ff]">&#123;</span>
        {" DIGITAL DIVINATION v2.077 "}
        <span className="text-[#bf00ff]">&#125;</span>
      </motion.p>

      {/* Decorative subtitle bar */}
      <motion.div
        className="mt-4 mx-auto w-64 h-px bg-gradient-to-r from-transparent via-[#00f3ff] to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      />
    </motion.div>
  )
}
