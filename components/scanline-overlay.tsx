"use client"

export function ScanlineOverlay() {
  return (
    <>
      {/* Scanline effect */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 243, 255, 0.1) 2px,
            rgba(0, 243, 255, 0.1) 4px
          )`,
        }}
      />

      {/* Moving scanline */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.08]"
        style={{
          background: `linear-gradient(
            to bottom,
            transparent 0%,
            transparent 45%,
            rgba(0, 243, 255, 0.15) 50%,
            transparent 55%,
            transparent 100%
          )`,
          backgroundSize: "100% 200%",
          animation: "scanline 8s linear infinite",
        }}
      />

      {/* Vignette effect */}
      <div
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background: `radial-gradient(
            ellipse at center,
            transparent 0%,
            transparent 60%,
            rgba(0, 0, 0, 0.4) 100%
          )`,
        }}
      />

      <style jsx global>{`
        @keyframes scanline {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 0% 100%;
          }
        }
      `}</style>
    </>
  )
}
