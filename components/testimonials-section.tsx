"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Quote, ArrowLeft, ArrowRight, Play } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Mme Aminata Diallo",
    role: "Mère d'élève",
    child: "Youssef - CM2",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    content:
      "Mon fils s'épanouit pleinement dans cet établissement. L'équilibre entre excellence académique et valeurs islamiques est parfait. Les enseignants sont dévoués et l'encadrement exceptionnel.",
    highlight: "Excellence académique et valeurs islamiques",
    video: false,
  },
  {
    id: 2,
    name: "Dr. Ibrahim Sow",
    role: "Père d'élève",
    child: "Fatima - 6ème",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    content:
      "Ma fille était timide, mais grâce à l'attention bienveillante de l'équipe, elle s'est transformée. Elle participe activement et ses résultats sont excellents. Un vrai miracle !",
    highlight: "Transformation positive remarquable",
    video: true,
  },
  {
    id: 3,
    name: "Mme Khadija Hassan",
    role: "Ancienne élève",
    child: "Diplômée 2020",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    content:
      "Grâce à la formation reçue ici, j'ai pu intégrer une grande école d'ingénieur. Les bases solides en sciences et la formation spirituelle m'accompagnent encore aujourd'hui.",
    highlight: "Préparation exceptionnelle pour l'avenir",
    video: false,
  },
  {
    id: 4,
    name: "M. Ahmed Al-Rashid",
    role: "Parent d'élève",
    child: "Omar - Terminale",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    content:
      "Mon fils prépare son baccalauréat avec confiance. L'accompagnement personnalisé et la préparation aux concours sont remarquables. Je recommande vivement !",
    highlight: "Préparation optimale au baccalauréat",
    video: false,
  },
  {
    id: 5,
    name: "Mme Mariam Ousmane",
    role: "Mère d'élève",
    child: "Aisha - Maternelle",
    avatar: "/placeholder.svg?height=80&width=80",
    rating: 5,
    content:
      "L'éveil islamique de ma petite fille est merveilleux à voir. Elle rentre à la maison en récitant des invocations et en parlant des histoires des prophètes. C'est exactement ce que nous cherchions.",
    highlight: "Éveil islamique authentique",
    video: true,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState<number | null>(null)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleVideoPlay = (id: number) => {
    setIsPlaying(isPlaying === id ? null : id)
  }

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 gradient-text font-amiri">
            شهادات الأولياء
          </h2>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">Témoignages de Notre Communauté</h3>
          <p className="text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez ce que disent les parents, élèves et anciens élèves de leur expérience au Complexe Islamique
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2">
                {/* Content */}
                <div className="p-8 lg:p-12">
                  <div className="flex items-center mb-6">
                    <Quote className="h-8 w-8 text-green-600 mr-3" />
                    <div className="flex">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  <blockquote className="text-lg lg:text-xl leading-relaxed text-gray-700 mb-6 italic">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  <div className="mb-6">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {testimonials[currentIndex].highlight}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Image
                        src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                        alt={testimonials[currentIndex].name}
                        width={60}
                        height={60}
                        className="rounded-full"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonials[currentIndex].name}</h4>
                        <p className="text-sm text-gray-600">{testimonials[currentIndex].role}</p>
                        <p className="text-xs text-green-600 font-medium">{testimonials[currentIndex].child}</p>
                      </div>
                    </div>

                    {testimonials[currentIndex].video && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleVideoPlay(testimonials[currentIndex].id)}
                        className="flex items-center space-x-2"
                      >
                        <Play className="h-4 w-4" />
                        <span>Vidéo</span>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Image/Video */}
                <div className="relative bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center min-h-[300px]">
                  {testimonials[currentIndex].video ? (
                    <div className="text-center">
                      <div
                        className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-green-700 transition-colors"
                        onClick={() => handleVideoPlay(testimonials[currentIndex].id)}
                      >
                        <Play className="h-8 w-8 text-white ml-1" />
                      </div>
                      <p className="text-green-700 font-medium">Témoignage Vidéo</p>
                      <p className="text-green-600 text-sm">Cliquez pour regarder</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Quote className="h-16 w-16 text-green-600 mx-auto mb-4" />
                      <p className="text-green-700 font-medium">Témoignage Écrit</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button variant="outline" size="sm" onClick={prevTestimonial}>
              <ArrowLeft className="h-4 w-4" />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-green-600" : "bg-gray-300"
                  }`}
                  aria-label={`Témoignage ${index + 1}`}
                />
              ))}
            </div>

            <Button variant="outline" size="sm" onClick={nextTestimonial}>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={50}
                    height={50}
                    className="rounded-full mr-3"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-gray-600">{testimonial.child}</p>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">Rejoignez notre communauté de parents satisfaits</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Planifier une Visite
            </Button>
            <Button size="lg" variant="outline">
              Lire Plus de Témoignages
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
