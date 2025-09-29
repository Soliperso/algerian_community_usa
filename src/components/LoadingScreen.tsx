'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  isLoading: boolean
  onLoadingComplete?: () => void
}

const LoadingScreen = ({ isLoading, onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    if (isLoading) {
      if (prefersReducedMotion) {
        // For reduced motion, complete loading quickly
        const timer = setTimeout(() => {
          setProgress(100)
          onLoadingComplete?.()
        }, 1000)
        return () => clearTimeout(timer)
      } else {
        // Normal animated loading
        const timer = setInterval(() => {
          setProgress(prev => {
            const newProgress = prev + Math.random() * 15 + 5
            if (newProgress >= 100) {
              clearInterval(timer)
              setTimeout(() => {
                onLoadingComplete?.()
              }, 500)
              return 100
            }
            return newProgress
          })
        }, 200)

        // Fallback to ensure loading never gets stuck
        const fallbackTimer = setTimeout(() => {
          clearInterval(timer)
          onLoadingComplete?.()
        }, 5000) // 5 second maximum loading time

        return () => {
          clearInterval(timer)
          clearTimeout(fallbackTimer)
        }
      }
    } else {
      setProgress(0)
    }
  }, [isLoading, onLoadingComplete, prefersReducedMotion])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-green-600 via-white to-red-600"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm" />
          
          <div className="relative z-10 text-center">
            {/* Logo/Icon */}
            <motion.div
              className="mb-8"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", stiffness: 200 }}
            >
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-600 to-red-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  🇩🇿
                </motion.span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              className="text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Algerian Community USA
            </motion.h1>

            <motion.p
              className="text-xl text-gray-600 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Connecting cultures, building community
            </motion.p>

            {/* Progress bar */}
            <motion.div
              className="w-80 h-2 bg-gray-200 rounded-full overflow-hidden mb-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-green-600 to-red-600 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </motion.div>

            {/* Progress percentage */}
            <motion.p
              className="text-lg font-semibold text-gray-700"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {Math.round(progress)}%
            </motion.p>

            {/* Loading dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-green-600 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
          </div>

          {/* Floating elements */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-green-300/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LoadingScreen