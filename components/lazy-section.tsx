"use client"

import { useInView } from "react-intersection-observer"
import type { ReactNode } from "react"

interface LazySectionProps {
  children: ReactNode
  threshold?: number
  rootMargin?: string
  className?: string
}

export function LazySection({ children, threshold = 0.1, rootMargin = "50px", className = "" }: LazySectionProps) {
  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce: true,
  })

  return (
    <div ref={ref} className={className}>
      {inView ? (
        children
      ) : (
        <div className="min-h-[200px] flex items-center justify-center">
          <div className="animate-pulse bg-gray-200 rounded-lg w-full h-32" />
        </div>
      )}
    </div>
  )
}
