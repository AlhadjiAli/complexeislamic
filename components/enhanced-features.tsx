"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Users,
  Globe,
  Award,
  Heart,
  Shield,
  Lightbulb,
  Target,
  Clock,
  CheckCircle,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: BookOpen,
    title: "Programme Bilingue",
    description: "Enseignement en français et arabe avec initiation à l'anglais dès le primaire",
    highlights: ["Français académique", "Arabe classique", "Anglais moderne"],
    color: "from-blue-500 to-cyan-500",
    badge: "Trilingue",
  },
  {
    icon: Heart,
    title: "Éducation Islamique",
    description: "Formation spirituelle complète basée sur le Coran et la Sunna authentique",
    highlights: ["Mémorisation Coran", "Hadith & Fiqh", "Akhlaq islamique"],
    color: "from-green-500 to-emerald-500",
    badge: "Authentique",
  },
  {
    icon: Users,
    title: "Classes Réduites",
    description: "Maximum 15 élèves par classe pour un suivi personnalisé optimal",
    highlights: ["Suivi individuel", "Attention personnalisée", "Progression adaptée"],
    color: "from-purple-500 to-indigo-500",
    badge: "15 max",
  },
  {
    icon: Globe,
    title: "Ouverture Internationale",
    description: "Préparation aux certifications internationales et échanges culturels",
    highlights: ["Certifications DELF", "Échanges scolaires", "Culture mondiale"],
    color: "from-orange-500 to-red-500",
    badge: "International",
  },
  {
    icon: Lightbulb,
    title: "Pédagogie Innovante",
    description: "Méthodes d'enseignement modernes adaptées aux besoins actuels",
    highlights: ["Apprentissage actif", "Outils numériques", "Projets collaboratifs"],
    color: "from-yellow-500 to-orange-500",
    badge: "Moderne",
  },
  {
    icon: Shield,
    title: "Environnement Sécurisé",
    description: "Cadre protégé et bienveillant favorisant l'épanouissement de chaque élève",
    highlights: ["Sécurité 24/7", "Surveillance médicale", "Accompagnement psychologique"],
    color: "from-emerald-500 to-teal-500",
    badge: "Sécurisé",
  },
]

const achievements = [
  { icon: Award, text: "Meilleur établissement privé de la région 2023" },
  { icon: Target, text: "98% de réussite aux examens officiels" },
  { icon: CheckCircle, text: "100% des diplômés admis dans l'enseignement supérieur" },
  { icon: Clock, text: "15 années d'excellence éducative continue" },
]

export function EnhancedFeatures() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 gradient-text font-amiri">
            مميزاتنا الفريدة
          </h2>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">Nos Atouts Distinctifs</h3>
          <p className="text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez ce qui fait de notre complexe islamique un choix d'excellence pour l'éducation de vos enfants
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-0 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden scale-on-hover"
            >
              <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="h-7 w-7 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-xs font-medium">
                    {feature.badge}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-green-600 transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>

                <div className="space-y-2">
                  {feature.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 lg:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4 font-amiri">إنجازاتنا المميزة</h3>
            <h4 className="text-xl lg:text-2xl font-bold mb-4">Nos Réalisations Remarquables</h4>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm leading-relaxed opacity-90">{achievement.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/about">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Découvrir Notre Histoire
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
