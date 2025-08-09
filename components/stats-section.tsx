"use client"

import { Card, CardContent } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/animated-counter"
import { Users, BookOpen, Award, GraduationCap, TrendingUp, Star } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: 487,
    label: "Élèves Inscrits",
    description: "De la maternelle au secondaire",
    color: "text-blue-600 bg-blue-100",
    trend: "+12% cette année",
  },
  {
    icon: BookOpen,
    value: 45,
    label: "Enseignants Qualifiés",
    description: "Experts dans leurs domaines",
    color: "text-green-600 bg-green-100",
    trend: "+3 nouveaux",
  },
  {
    icon: Award,
    value: 98,
    suffix: "%",
    label: "Taux de Réussite",
    description: "Aux examens officiels",
    color: "text-purple-600 bg-purple-100",
    trend: "+2% vs 2023",
  },
  {
    icon: GraduationCap,
    value: 15,
    label: "Années d'Excellence",
    description: "Au service de l'éducation",
    color: "text-orange-600 bg-orange-100",
    trend: "Depuis 2009",
  },
  {
    icon: Star,
    value: 24,
    label: "Classes Actives",
    description: "Tous niveaux confondus",
    color: "text-yellow-600 bg-yellow-100",
    trend: "Effectif optimal",
  },
  {
    icon: TrendingUp,
    value: 96,
    suffix: "%",
    label: "Satisfaction Parents",
    description: "Enquête annuelle 2024",
    color: "text-emerald-600 bg-emerald-100",
    trend: "+4% vs 2023",
  },
]

export function StatsSection() {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 gradient-text font-amiri">
            إحصائياتنا
          </h2>
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">Nos Chiffres Clés</h3>
          <p className="text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto">
            Des résultats qui témoignent de notre engagement envers l'excellence éducative et les valeurs islamiques
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover group"
            >
              <CardContent className="p-6 lg:p-8 text-center">
                <div
                  className={`w-16 h-16 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
                >
                  <stat.icon className="h-8 w-8" />
                </div>

                <div className="text-3xl lg:text-4xl font-bold mb-2 text-gray-900">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix || ""} duration={2500} />
                </div>

                <h3 className="text-lg font-semibold mb-2 text-gray-800">{stat.label}</h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{stat.description}</p>

                <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.trend}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-full font-medium">
            <Award className="h-5 w-5 mr-2" />
            Établissement reconnu par le Ministère de l'Éducation du Cameroun
          </div>
        </div>
      </div>
    </section>
  )
}
