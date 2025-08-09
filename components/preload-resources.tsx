// preload-resources.tsx

"use client"

import { useEffect } from 'react';

import { preloadImage } from '@/lib/image-optimization';

interface PreloadResourcesProps {
  images?: string[]
  fonts?: string[]
  scripts?: string[]
}

export function PreloadResources({ images = [], fonts = [], scripts = [] }: PreloadResourcesProps) {
  useEffect(() => {
    // Preload critical images
    images.forEach((src) => {
      preloadImage(src, { quality: 85, format: "webp" })
    })

    // Preload fonts
    fonts.forEach((fontUrl) => {
      const link = document.createElement("link")
      link.rel = "preload"
      link.as = "font"
      link.type = "font/woff2"
      link.href = fontUrl
      link.crossOrigin = "anonymous"
      document.head.appendChild(link)
    })

    // Preload scripts
    scripts.forEach((scriptUrl) => {
      const link = document.createElement("link")
      link.rel = "preload"
      link.as = "script"
      link.href = scriptUrl
      document.head.appendChild(link)
    })
  }, [images, fonts, scripts])

  return null
}
