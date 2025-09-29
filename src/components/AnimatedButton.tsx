'use client'

import { motion } from 'framer-motion'
import { useState, MouseEvent } from 'react'

interface AnimatedButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

interface Ripple {
  x: number
  y: number
  id: number
}

const AnimatedButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '' 
}: AnimatedButtonProps) => {
  const [ripples, setRipples] = useState<Ripple[]>([])
  const [rippleId, setRippleId] = useState(0)

  const createRipple = (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget
    const rect = button.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    
    const newRipple: Ripple = {
      x,
      y,
      id: rippleId
    }

    setRippleId(prev => prev + 1)

    setRipples(prev => [...prev, newRipple])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
    }, 600)

    onClick?.()
  }

  const baseClasses = variant === 'primary' 
    ? 'bg-green-700 text-white hover:bg-green-800' 
    : 'border-2 border-green-700 text-green-700 hover:bg-green-50'

  return (
    <motion.button
      className={`
        ${baseClasses}
        px-8 py-3 rounded-lg font-semibold transition-all duration-300 
        relative overflow-hidden group cursor-pointer
        ${className}
      `}
      onClick={createRipple}
      whileHover={{ 
        scale: 1.05,
        boxShadow: '0 10px 25px rgba(22, 163, 74, 0.3)'
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }}
    >
      {/* Background pulse effect */}
      <motion.div
        className="absolute inset-0 bg-white/20 rounded-lg"
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ 
          scale: 1, 
          opacity: [0, 0.5, 0],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute bg-white/30 rounded-full pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 20, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}

      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.8 }}
      />

      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}

export default AnimatedButton