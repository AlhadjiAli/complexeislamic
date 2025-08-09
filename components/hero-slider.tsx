// hero-slider.tsx

"use client"

import { useState, useEffect } from "react"
import { OptimizedImage } from "@/components/optimized-image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight } from "lucide-react"
import Link from "next/link"

interface SlideData {
  id: number
  title: string
  arabicTitle: string
  subtitle: string
  description: string
  image: string
  cta: {
    text: string
    href: string
  }
  badge?: string
  color: string
}

const slides: SlideData[] = [
  {
    id: 1,
    title: "Excellence Académique",
    arabicTitle: "التميز الأكاديمي",
    subtitle: "Formation d'élite basée sur les valeurs islamiques",
    description:
      "Découvrez notre approche unique qui allie rigueur académique moderne et enseignement islamique authentique pour former les leaders de demain.",
    image: "/placeholder.svg?height=600&width=1200&text=Excellence+Académique",
    // image: "/hero-01.jpeg",
    cta: {
      text: "Découvrir nos programmes",
      href: "/about",
    },
    badge: "98% de réussite",
    color: "from-blue-600 to-cyan-600",
  },
  {
    id: 2,
    title: "Éducation Islamique",
    arabicTitle: "التربية الإسلامية",
    subtitle: "Valeurs authentiques et formation spirituelle",
    description:
      "Un environnement éducatif qui nourrit l'âme et l'esprit, où chaque élève grandit dans la foi et la connaissance selon les enseignements du Coran et de la Sunna.",
    image: "/placeholder.svg?height=600&width=1200&text=Éducation+Islamique",
    cta: {
      text: "Notre approche islamique",
      href: "/about",
    },
    badge: "Enseignement authentique",
    color: "from-green-600 to-emerald-600",
  },
  {
    id: 3,
    title: "Innovation Pédagogique",
    arabicTitle: "الابتكار التربوي",
    subtitle: "Méthodes modernes et technologies éducatives",
    description:
      "Nous intégrons les dernières innovations pédagogiques tout en préservant nos valeurs traditionnelles pour offrir une éducation du 21ème siècle.",
    image: "/placeholder.svg?height=600&width=1200&text=Innovation+Pédagogique",
    cta: {
      text: "Nos innovations",
      href: "/about",
    },
    badge: "Technologie avancée",
    color: "from-purple-600 to-indigo-600",
  },
  {
    id: 4,
    title: "Communauté Unie",
    arabicTitle: "مجتمع متحد",
    subtitle: "Une famille éducative bienveillante",
    description:
      "Rejoignez une communauté où parents, élèves et enseignants travaillent ensemble pour créer un environnement d'apprentissage exceptionnel.",
    image: "/placeholder.svg?height=600&width=1200&text=Communauté+Unie",
    cta: {
      text: "Rejoindre notre famille",
      href: "/contact",
    },
    badge: "500+ familles",
    color: "from-orange-600 to-red-600",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isPlaying])

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  if (isLoading) {
    return (
      <div className="relative h-[70vh] lg:h-[80vh] bg-gradient-to-br from-green-100 to-emerald-100 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-200 rounded-full animate-pulse mb-4 mx-auto" />
            <div className="h-4 bg-green-200 rounded w-48 animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  const currentSlideData = slides[currentSlide]

  return (
    <div className="relative h-[70vh] lg:h-[80vh] overflow-hidden rounded-2xl shadow-2xl">
      {/* Background Image */}
      <div className="absolute inset-0">
        <OptimizedImage
          src={currentSlideData.image}
          alt={currentSlideData.title}
          fill
          className="object-cover transition-transform duration-1000 ease-in-out"
          priority
          sizes="100vw"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${currentSlideData.color} opacity-80`} />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="px-6 sm:px-8 lg:px-12 max-w-4xl">
          {/* Badge */}
          {currentSlideData.badge && (
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              {currentSlideData.badge}
            </Badge>
          )}

          {/* Arabic Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 font-amiri leading-tight">
            {currentSlideData.arabicTitle}
          </h1>

          {/* French Title */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
            {currentSlideData.title}
          </h2>

          {/* Subtitle */}
          <h3 className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-6 font-medium">{currentSlideData.subtitle}</h3>

          {/* Description */}
          <p className="text-base lg:text-lg text-white/80 mb-8 leading-relaxed max-w-2xl">
            {currentSlideData.description}
          </p>

          {/* CTA Button */}
          <Link href={currentSlideData.cta.href}>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
            >
              {currentSlideData.cta.text}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
        {/* Slide Indicators */}
        <div className="flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Aller à la diapositive ${index + 1}`}
            />
          ))}
        </div>

        {/* Control Buttons */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={prevSlide}
            className="text-white hover:bg-white/20 backdrop-blur-sm"
            aria-label="Diapositive précédente"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={togglePlayPause}
            className="text-white hover:bg-white/20 backdrop-blur-sm"
            aria-label={isPlaying ? "Mettre en pause" : "Reprendre"}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextSlide}
            className="text-white hover:bg-white/20 backdrop-blur-sm"
            aria-label="Diapositive suivante"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-300 ease-linear"
          style={{
            width: `${((currentSlide + 1) / slides.length) * 100}%`,
          }}
        />
      </div>
    </div>
  )
}
