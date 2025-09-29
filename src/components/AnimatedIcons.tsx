'use client'

import { motion } from 'framer-motion'

interface IconProps {
  className?: string
}

export const CalendarIcon = ({ className = '' }: IconProps) => (
  <motion.svg
    className={`w-8 h-8 ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    whileHover={{ scale: 1.1, rotate: 5 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <motion.rect
      x="3" y="4" width="18" height="18" rx="2" ry="2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    />
    <motion.line
      x1="16" y1="2" x2="16" y2="6"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    />
    <motion.line
      x1="8" y1="2" x2="8" y2="6"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    />
    <motion.line
      x1="3" y1="10" x2="21" y2="10"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    />
  </motion.svg>
)

export const BookIcon = ({ className = '' }: IconProps) => (
  <motion.svg
    className={`w-8 h-8 ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    whileHover={{ scale: 1.1, rotate: -5 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <motion.path
      d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    />
    <motion.path
      d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.2, delay: 0.4 }}
    />
    <motion.line
      x1="8" y1="8" x2="16" y2="8"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
    />
    <motion.line
      x1="8" y1="12" x2="14" y2="12"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
    />
  </motion.svg>
)

export const GraduationIcon = ({ className = '' }: IconProps) => (
  <motion.svg
    className={`w-8 h-8 ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    whileHover={{ scale: 1.1, y: -3 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <motion.path
      d="M22 10v6M2 10l10-5 10 5-10 5z"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    />
    <motion.path
      d="M6 12v5c3 3 9 3 12 0v-5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    />
  </motion.svg>
)

export const ChatIcon = ({ className = '' }: IconProps) => (
  <motion.svg
    className={`w-8 h-8 ${className}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    whileHover={{ scale: 1.1 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <motion.path
      d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    />
    <motion.circle
      cx="9" cy="10" r="1"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3, delay: 1 }}
    />
    <motion.circle
      cx="15" cy="10" r="1"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3, delay: 1.2 }}
    />
    <motion.circle
      cx="12" cy="10" r="1"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3, delay: 1.4 }}
    />
  </motion.svg>
)