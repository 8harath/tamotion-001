"use client"

import { useEffect, useState } from "react"

export default function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true)
  const [animationPhase, setAnimationPhase] = useState(0)

  useEffect(() => {
    // Phase 0: Particle formation (0-1.2s)
    const phase1Timer = setTimeout(() => setAnimationPhase(1), 1200)

    // Phase 1: Logo crystallization (1.2-2.4s)
    const phase2Timer = setTimeout(() => setAnimationPhase(2), 2400)

    // Phase 2: Brand presentation (2.4-3.2s)
    const completeTimer = setTimeout(() => {
      setAnimationPhase(3)
      setTimeout(() => setIsLoading(false), 300)
    }, 3200)

    return () => {
      clearTimeout(phase1Timer)
      clearTimeout(phase2Timer)
      clearTimeout(completeTimer)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a] flex items-center justify-center">
      <div className="relative">
        {/* Particle Animation Container */}
        <div className="w-80 h-20 relative overflow-hidden">
          {/* Animated Particles */}
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-[#dc2626] rounded-full transition-all duration-1000 ${
                animationPhase >= 1 ? "opacity-0" : "opacity-100"
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.02}s`,
                transform: animationPhase >= 1 ? "scale(0)" : "scale(1)",
              }}
            />
          ))}

          {/* Logo Text */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-800 ${
              animationPhase >= 1 ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <h1
              className={`text-4xl font-bold tracking-wider transition-all duration-500 ${
                animationPhase >= 2 ? "text-white" : "text-[#dc2626]"
              }`}
            >
              TAMOTION
            </h1>
          </div>
        </div>

        {/* Tagline */}
        <div
          className={`text-center mt-4 transition-all duration-500 ${
            animationPhase >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-[#9ca3af] text-sm tracking-wide">Where Motion Meets Imagination</p>
          <div
            className={`h-0.5 bg-gradient-to-r from-transparent via-[#dc2626] to-transparent mt-2 transition-all duration-700 ${
              animationPhase >= 2 ? "w-full" : "w-0"
            }`}
          />
        </div>

        {/* Skip Button */}
        <button
          onClick={() => setIsLoading(false)}
          className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-[#9ca3af] text-xs hover:text-white transition-colors"
        >
          Skip Animation
        </button>
      </div>
    </div>
  )
}
