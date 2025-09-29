'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  duration: number
}

const AnimatedBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const createParticles = () => {
      const newParticles: Particle[] = []
      // Use deterministic values to avoid hydration mismatch
      const predefinedParticles = [
        { x: 10, y: 15, size: 4, opacity: 0.2, duration: 20 },
        { x: 25, y: 30, size: 3, opacity: 0.15, duration: 18 },
        { x: 40, y: 10, size: 5, opacity: 0.25, duration: 22 },
        { x: 55, y: 45, size: 2, opacity: 0.1, duration: 16 },
        { x: 70, y: 20, size: 6, opacity: 0.3, duration: 24 },
        { x: 85, y: 35, size: 3, opacity: 0.18, duration: 19 },
        { x: 15, y: 60, size: 4, opacity: 0.22, duration: 21 },
        { x: 30, y: 75, size: 5, opacity: 0.28, duration: 17 },
        { x: 45, y: 85, size: 2, opacity: 0.12, duration: 23 },
        { x: 60, y: 65, size: 3, opacity: 0.16, duration: 20 },
        { x: 75, y: 80, size: 4, opacity: 0.24, duration: 18 },
        { x: 90, y: 55, size: 6, opacity: 0.32, duration: 25 },
        { x: 5, y: 40, size: 3, opacity: 0.14, duration: 19 },
        { x: 20, y: 90, size: 5, opacity: 0.26, duration: 21 },
        { x: 35, y: 5, size: 2, opacity: 0.11, duration: 17 },
        { x: 50, y: 25, size: 4, opacity: 0.19, duration: 22 },
        { x: 65, y: 40, size: 3, opacity: 0.17, duration: 20 },
        { x: 80, y: 70, size: 5, opacity: 0.29, duration: 24 },
        { x: 95, y: 85, size: 2, opacity: 0.13, duration: 18 },
        { x: 12, y: 50, size: 4, opacity: 0.21, duration: 23 }
      ]

      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: predefinedParticles[i].x,
          y: predefinedParticles[i].y,
          size: predefinedParticles[i].size,
          opacity: predefinedParticles[i].opacity,
          duration: predefinedParticles[i].duration
        })
      }
      setParticles(newParticles)
    }

    createParticles()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" suppressHydrationWarning>
      {/* Enhanced Algerian flag gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(45deg, #16a34a 0%, #ffffff 40%, #ffffff 60%, #dc2626 100%)',
            'linear-gradient(90deg, #16a34a 0%, #ffffff 35%, #ffffff 65%, #dc2626 100%)',
            'linear-gradient(135deg, #16a34a 0%, #ffffff 30%, #ffffff 70%, #dc2626 100%)',
            'linear-gradient(180deg, #16a34a 0%, #ffffff 25%, #ffffff 75%, #dc2626 100%)',
            'linear-gradient(225deg, #16a34a 0%, #ffffff 35%, #ffffff 65%, #dc2626 100%)',
            'linear-gradient(270deg, #16a34a 0%, #ffffff 40%, #ffffff 60%, #dc2626 100%)',
            'linear-gradient(45deg, #16a34a 0%, #ffffff 40%, #ffffff 60%, #dc2626 100%)'
          ]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Traditional Islamic geometric patterns */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, #16a34a 2px, transparent 2px),
            radial-gradient(circle at 75% 25%, #dc2626 2px, transparent 2px),
            radial-gradient(circle at 25% 75%, #dc2626 2px, transparent 2px),
            radial-gradient(circle at 75% 75%, #16a34a 2px, transparent 2px),
            linear-gradient(45deg, transparent 40%, rgba(22, 163, 74, 0.1) 50%, transparent 60%)
          `,
          backgroundSize: '80px 80px, 80px 80px, 80px 80px, 80px 80px, 40px 40px'
        }}
        animate={{
          backgroundPosition: [
            '0px 0px, 0px 0px, 0px 0px, 0px 0px, 0px 0px',
            '80px 80px, 80px 80px, 80px 80px, 80px 80px, 40px 40px'
          ]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/20 backdrop-blur-sm"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            opacity: particle.opacity
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 360]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Geometric shapes */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-white/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div
        className="absolute top-3/4 right-1/4 w-24 h-24 border-2 border-white/10 rounded-full"
        animate={{ 
          rotate: -360,
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
        }}
      />

      <motion.div
        className="absolute top-1/2 right-1/3 w-16 h-16 bg-white/5 transform rotate-45"
        animate={{
          rotate: [45, 405],
          y: [0, -20, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />
    </div>
  )
}

export default AnimatedBackground