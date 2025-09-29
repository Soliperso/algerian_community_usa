'use client'

import { motion } from 'framer-motion'

// Cultural icon components using SVG paths
export const MosqueIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2 4h-4l2-4zm6 4h-2v14h2v-14zm-10 0h-2v14h2v-14zm3 2v12h2v-12h-2zm-5 0v10h1v-10h-1zm10 0v10h1v-10h-1zm-7 12h4v2h-4v-2z"/>
  </svg>
)

export const StarIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1l3.09 6.26L22 8.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 13.14 2 8.27l6.91-1.01L12 1z"/>
  </svg>
)

export const CrescentIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.09 0 2.14-.18 3.12-.5-2.29-1.46-3.82-4.03-3.82-6.95 0-4.52 3.68-8.18 8.2-8.18.52 0 1.03.05 1.5.15C19.74 4.42 16.12 2 12 2z"/>
  </svg>
)

export const PalmTreeIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 22l-1-1.5c-2-3-5-7-5-10.5 0-3.31 2.69-6 6-6s6 2.69 6 6c0 3.5-3 7.5-5 10.5L12 22zm0-15c-1.38 0-2.5 1.12-2.5 2.5S10.62 12 12 12s2.5-1.12 2.5-2.5S13.38 7 12 7z"/>
  </svg>
)

export const ColumnsIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 2h4v20H4V2zm6 0h4v20h-4V2zm6 0h4v20h-4V2z"/>
  </svg>
)

export const TheaterIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-6h4v2h-4v-2zm0-4h4v2h-4v-2z"/>
  </svg>
)

export const BeadsIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"/>
  </svg>
)

export const WheatIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l-2 6-2-2v4l2-2 2 6 2-6 2 2v-4l-2 2L12 2zm-6 8l-2 6-2-2v4l2-2 2 6h2l-2-6 2-2v-4l-2 2zm12 0l2 6 2-2v4l-2-2-2 6h-2l2-6-2-2v-4l2 2z"/>
  </svg>
)

export const EagleIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2c-1 0-2 .5-2.5 1.5L8 6l-2-1.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-3 1-3 3 0 2 2 4 4 5l7 4 7-4c2-1 4-3 4-5 0-2-1.5-3-3-3-1 0-2 .5-2.5 1.5L16 6l-1.5-2.5C14 2.5 13 2 12 2z"/>
  </svg>
)

export const VaseIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 2v4c0 1-1 2-2 2v14h10V8c-1 0-2-1-2-2V2H9zm2 18h2v-2h-2v2zm0-4h2v-2h-2v2zm0-4h2v-2h-2v2z"/>
  </svg>
)