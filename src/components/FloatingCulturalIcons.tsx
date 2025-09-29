'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { 
  MosqueIcon, 
  StarIcon, 
  CrescentIcon, 
  PalmTreeIcon, 
  ColumnsIcon, 
  TheaterIcon, 
  BeadsIcon, 
  WheatIcon, 
  EagleIcon, 
  VaseIcon 
} from './CulturalIcons'

interface CulturalIcon {
  id: number
  icon: React.ComponentType<{ className?: string }>
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

const FloatingCulturalIcons = () => {
  const [icons, setIcons] = useState<CulturalIcon[]>([])

  const culturalIconComponents = [
    VaseIcon, MosqueIcon, PalmTreeIcon, StarIcon, CrescentIcon, 
    ColumnsIcon, TheaterIcon, BeadsIcon, WheatIcon, EagleIcon
  ]

  useEffect(() => {
    const createIcons = () => {
      const newIcons: CulturalIcon[] = []
      // Use deterministic values to avoid hydration mismatch
      const predefinedPositions = [
        { x: 10, y: 20, size: 25, duration: 25, delay: 1 },
        { x: 80, y: 15, size: 20, duration: 30, delay: 2 },
        { x: 15, y: 70, size: 30, duration: 28, delay: 0.5 },
        { x: 85, y: 80, size: 18, duration: 35, delay: 3 },
        { x: 50, y: 10, size: 22, duration: 32, delay: 1.5 },
        { x: 25, y: 45, size: 28, duration: 26, delay: 4 },
        { x: 75, y: 35, size: 24, duration: 29, delay: 2.5 },
        { x: 5, y: 50, size: 19, duration: 33, delay: 0 },
        { x: 90, y: 60, size: 26, duration: 27, delay: 3.5 },
        { x: 40, y: 85, size: 21, duration: 31, delay: 1 },
        { x: 60, y: 25, size: 23, duration: 34, delay: 2 },
        { x: 30, y: 65, size: 27, duration: 28, delay: 4.5 }
      ]

      for (let i = 0; i < 12; i++) {
        newIcons.push({
          id: i,
          icon: culturalIconComponents[i % culturalIconComponents.length],
          x: predefinedPositions[i].x,
          y: predefinedPositions[i].y,
          size: predefinedPositions[i].size,
          duration: predefinedPositions[i].duration,
          delay: predefinedPositions[i].delay
        })
      }
      setIcons(newIcons)
    }

    createIcons()
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map((icon) => {
        const IconComponent = icon.icon
        return (
          <motion.div
            key={icon.id}
            className="absolute text-white/30 backdrop-blur-sm rounded-full flex items-center justify-center"
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              width: icon.size,
              height: icon.size
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0.5, 1, 0.5],
              rotate: [0, 360],
              y: [0, -50, 0],
              x: [0, 15, 0]
            }}
            transition={{
              duration: icon.duration,
              delay: icon.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <IconComponent 
              className="w-4 h-4" 
              style={{ 
                width: `${icon.size * 0.6}px`, 
                height: `${icon.size * 0.6}px` 
              }} 
            />
          </motion.div>
        )
      })}

      {/* Traditional pattern elements */}
      <motion.div
        className="absolute top-1/4 left-1/6 w-20 h-20 border-2 border-white/10"
        style={{
          background: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(255,255,255,0.05) 5px, rgba(255,255,255,0.05) 10px)'
        }}
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/6 w-16 h-16 rounded-full border-2 border-white/10"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.05) 30%, transparent 70%)'
        }}
        animate={{
          rotate: -360,
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Star pattern */}
      <motion.div
        className="absolute top-1/3 right-1/4 w-12 h-12"
        animate={{
          rotate: 360,
          scale: [0.8, 1.2, 0.8]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <div className="w-full h-full relative">
          <div className="absolute inset-0 bg-white/10 transform rotate-45" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
        </div>
      </motion.div>
    </div>
  )
}

export default FloatingCulturalIcons