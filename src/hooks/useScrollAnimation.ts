'use client'

import { useEffect, useRef, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const [isInView, setIsInView] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const {
    threshold = 0.2,
    rootMargin = '0px',
    triggerOnce = true
  } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting
        
        if (triggerOnce) {
          if (inView && !hasTriggered) {
            setIsInView(true)
            setHasTriggered(true)
          }
        } else {
          setIsInView(inView)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce, hasTriggered])

  return { ref, isInView }
}

export const useStaggeredScrollAnimation = (itemCount: number, options: UseScrollAnimationOptions = {}) => {
  const { ref, isInView } = useScrollAnimation(options)
  
  const getItemDelay = (index: number) => {
    return isInView ? index * 0.1 : 0
  }

  return { ref, isInView, getItemDelay }
}