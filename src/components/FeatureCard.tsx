'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  delay?: number
}

const FeatureCard = ({ icon, title, description, delay = 0 }: FeatureCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -10,
        rotateY: isFlipped ? 0 : 10,
        transition: { duration: 0.3 }
      }}
      onHoverStart={() => setIsFlipped(true)}
      onHoverEnd={() => setIsFlipped(false)}
      className="relative"
    >
      <motion.div
        className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center h-full border border-white/20 overflow-hidden group cursor-pointer"
        whileHover={{
          boxShadow: "0 20px 40px rgba(22, 163, 74, 0.15)",
          borderColor: "rgba(22, 163, 74, 0.3)"
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Hover background effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-green-100/50 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.3 }}
        />

        {/* Icon container with animation */}
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden"
          whileHover={{ 
            scale: 1.1,
            rotate: 360,
            background: "linear-gradient(135deg, #dcfce7, #bbf7d0)"
          }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon background pulse */}
          <motion.div
            className="absolute inset-0 bg-green-300/30 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.1, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            className="text-green-700 relative z-10"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.div>
        </motion.div>

        {/* Title with typewriter-like reveal */}
        <motion.h4
          className="text-xl font-semibold mb-3 text-gray-900"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.3 }}
        >
          {title}
        </motion.h4>

        {/* Description with staggered word animation */}
        <motion.p
          className="text-gray-600 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.5 }}
        >
          {description}
        </motion.p>

        {/* Decorative elements */}
        <motion.div
          className="absolute top-2 right-2 w-2 h-2 bg-green-300/40 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute bottom-2 left-2 w-1 h-1 bg-green-400/50 rounded-full"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.3, 0.7, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* Shimmer effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.8 }}
        />
      </motion.div>
    </motion.div>
  )
}

export default FeatureCard