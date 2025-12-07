"use client"

import { useState, useRef } from "react"
import { TarotApp } from "./tarot-app"
import { ScanlineOverlay } from "./scanline-overlay"

export function SessionWrapper() {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleStartSession = () => {
    setIsSessionActive(true)
    // Play audio after user interaction to bypass browser autoplay restrictions
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Audio playback failed:", err)
      })
    }
  }

  return (
    <>
      {/* Background audio element */}
      <audio ref={audioRef} src="/ares.mp3" loop preload="auto" />

      {!isSessionActive ? (
        // Entrance State
        <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
          <ScanlineOverlay />

          {/* Animated background glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#bf00ff]/20 rounded-full blur-[150px] animate-pulse" />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00f3ff]/15 rounded-full blur-[100px] animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center gap-12 px-4">
            {/* Title with glitch effect */}
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold font-serif tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-b from-[#00f3ff] via-[#bf00ff] to-[#00f3ff] drop-shadow-[0_0_30px_rgba(0,243,255,0.5)] animate-pulse">
                NEON ORACLE
              </h1>
              <p className="mt-4 text-[#00f3ff]/60 text-sm tracking-[0.5em] uppercase">Digital Divination · 2077</p>
            </div>

            {/* Start Session Button */}
            <button
              onClick={handleStartSession}
              className="group relative px-12 py-5 bg-black/50 border-2 border-[#00f3ff] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,243,255,0.6)]"
            >
              {/* Button glow background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#00f3ff]/0 via-[#00f3ff]/20 to-[#00f3ff]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Scanning line effect */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00f3ff] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>

              <span className="relative z-10 text-[#00f3ff] font-bold text-xl tracking-[0.2em] uppercase">
                НАЧАТЬ СЕАНС
              </span>
            </button>

            {/* Subtitle */}
            <p className="text-[#bf00ff]/50 text-xs tracking-widest animate-pulse">
              [ CLICK TO ENTER THE DATA STREAM ]
            </p>
          </div>

          {/* Decorative corner elements */}
          <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-[#00f3ff]/30" />
          <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-[#00f3ff]/30" />
          <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-[#00f3ff]/30" />
          <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-[#00f3ff]/30" />
        </div>
      ) : (
        // Session State - Full Tarot UI
        <TarotApp />
      )}
    </>
  )
}
