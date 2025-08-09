"use client"

import { useState } from "react"
import { OptimizedImage } from "@/components/optimized-image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, ChevronLeft, ChevronRight, ZoomIn, Download } from "lucide-react"

interface GalleryImage {
  id: string
  src: string
  alt: string
  title: string
  category: string
  description?: string
}

interface ImageGalleryProps {
  images: GalleryImage[]
  columns?: number
  showCategories?: boolean
}

export function ImageGallery({ images, columns = 3, showCategories = true }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = ["all", ...Array.from(new Set(images.map((img) => img.category)))]

  const filteredImages = selectedCategory === "all" ? images : images.filter((img) => img.category === selectedCategory)

  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = "unset"
  }

  const navigateImage = (direction: "prev" | "next") => {
    if (!selectedImage) return

    const currentIndex = filteredImages.findIndex((img) => img.id === selectedImage.id)
    let newIndex

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0
    }

    setSelectedImage(filteredImages[newIndex])
  }

  const downloadImage = () => {
    if (!selectedImage) return

    const link = document.createElement("a")
    link.href = selectedImage.src
    link.download = selectedImage.title
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      {showCategories && (
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-green-600 hover:bg-green-700" : ""}
            >
              {category === "all" ? "Toutes" : category}
            </Button>
          ))}
        </div>
      )}

      {/* Image Grid */}
      <div
        className={`grid gap-4 ${
          columns === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : columns === 3
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        }`}
      >
        {filteredImages.map((image) => (
          <Card
            key={image.id}
            className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => openLightbox(image)}
          >
            <div className="relative aspect-square overflow-hidden">
              <OptimizedImage
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Category Badge */}
              <Badge variant="secondary" className="absolute top-2 left-2 bg-white/90 text-gray-800">
                {image.category}
              </Badge>
            </div>

            <CardContent className="p-4">
              <h3 className="font-semibold text-sm line-clamp-2">{image.title}</h3>
              {image.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{image.description}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={closeLightbox}>
          <div className="relative max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={closeLightbox}
            >
              <X className="h-4 w-4" />
            </Button>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={() => navigateImage("prev")}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={() => navigateImage("next")}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Download Button */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 left-4 z-10 bg-black/50 text-white hover:bg-black/70"
              onClick={downloadImage}
            >
              <Download className="h-4 w-4" />
            </Button>

            {/* Image */}
            <OptimizedImage
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={800}
              height={600}
              className="max-w-full max-h-full object-contain"
              priority
            />

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
              <h3 className="font-semibold text-lg">{selectedImage.title}</h3>
              {selectedImage.description && <p className="text-sm opacity-90 mt-1">{selectedImage.description}</p>}
              <Badge variant="secondary" className="mt-2">
                {selectedImage.category}
              </Badge>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
