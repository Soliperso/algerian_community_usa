'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { SparklesIcon, AcademicCapIcon, UsersIcon, TrophyIcon, BellIcon } from '@/components/UIIcons'

interface NewsItem {
  id: number
  text: string
  type: 'event' | 'news' | 'announcement'
  icon: React.ComponentType<{ className?: string }>
}

const NewsTicker = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const newsItems: NewsItem[] = [
    { id: 1, text: "Upcoming: Eid Celebration in New York - March 15th", type: "event", icon: SparklesIcon },
    { id: 2, text: "New Arabic Language Classes Starting in Los Angeles", type: "announcement", icon: AcademicCapIcon },
    { id: 3, text: "Community Outreach Program Helps 500+ Families", type: "news", icon: UsersIcon },
    { id: 4, text: "Cultural Heritage Workshop in Chicago - April 2nd", type: "event", icon: AcademicCapIcon },
    { id: 5, text: "Young Professionals Network Launches in Dallas", type: "announcement", icon: BellIcon },
    { id: 6, text: "Scholarship Program Awards $50,000 to Students", type: "news", icon: TrophyIcon },
    { id: 7, text: "Traditional Music Concert in San Francisco", type: "event", icon: SparklesIcon }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [newsItems.length])

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'event': return 'text-green-700'
      case 'news': return 'text-blue-700'
      case 'announcement': return 'text-red-600'
      default: return 'text-gray-700'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 5.5, duration: 0.8 }}
      className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg px-6 py-3 shadow-lg max-w-4xl mx-auto mb-8"
    >
      <div className="flex items-center justify-center">
        <motion.div
          className="flex items-center space-x-2 min-h-[24px]"
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="inline-block w-2 h-2 bg-green-500 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <span className="text-sm font-medium text-gray-500">LATEST:</span>
          {(() => {
            const IconComponent = newsItems[currentIndex].icon
            return <IconComponent className="w-4 h-4 text-gray-600" />
          })()}
          <span className={`text-sm font-semibold ${getTypeColor(newsItems[currentIndex].type)}`}>
            {newsItems[currentIndex].text}
          </span>
        </motion.div>
      </div>

      {/* Progress indicator */}
      <div className="flex justify-center mt-2 space-x-1">
        {newsItems.map((_, index) => (
          <motion.div
            key={index}
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              index === currentIndex ? 'bg-green-500' : 'bg-gray-300'
            }`}
            animate={index === currentIndex ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default NewsTicker