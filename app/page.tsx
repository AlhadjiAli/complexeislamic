// page.tsx

import {
  ArrowRight,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { EnhancedFeatures } from '@/components/enhanced-features';
import { HeroSlider } from '@/components/hero-slider';
import { LazySection } from '@/components/lazy-section';
import { LocationMap } from '@/components/location-map';
import { Navigation } from '@/components/navigation';
import { OptimizedImage } from '@/components/optimized-image';
import { PerformanceMonitor } from '@/components/performance-monitor';
import { StatsSection } from '@/components/stats-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

const educationLevels = [
  {
    title: "Maternelle",
    arabicTitle: "الروضة",
    description: "Éveil et développement des tout-petits dans un environnement bienveillant et stimulant",
    age: "3-5 ans",
    href: "/maternelle",
    image: "/placeholder.svg?height=250&width=350",
    color: "from-blue-500 to-cyan-500",
    features: ["Éveil islamique", "Jeux éducatifs", "Apprentissage ludique"],
  },
  {
    title: "Primaire",
    arabicTitle: "الابتدائي",
    description: "Apprentissage fondamental avec une approche pédagogique moderne et interactive",
    age: "6-11 ans",
    href: "/primaire",
    image: "/placeholder.svg?height=250&width=350",
    color: "from-green-500 to-emerald-500",
    features: ["Coran et Hadith", "Sciences modernes", "Langues (FR/AR/EN)"],
  },
  {
    title: "Secondaire",
    arabicTitle: "الثانوي",
    description: "Préparation à l'excellence académique et aux examens officiels avec un encadrement personnalisé",
    age: "12-18 ans",
    href: "/secondaire",
    image: "/placeholder.svg?height=250&width=350",
    color: "from-purple-500 to-indigo-500",
    features: ["Préparation BAC", "Orientation universitaire", "Leadership islamique"],
  },
]

const recentEvents = [
  {
    id: 1,
    title: "Concours de Récitation du Coran",
    date: "15 Mars 2024",
    category: "Religieux",
    image: "/placeholder.svg?height=200&width=300",
    description: "Compétition annuelle de mémorisation et récitation du Saint Coran pour tous les niveaux",
    featured: true,
  },
  {
    id: 2,
    title: "Journée Portes Ouvertes",
    date: "22 Mars 2024",
    category: "Événement",
    image: "/placeholder.svg?height=200&width=300",
    description: "Découvrez nos installations et rencontrez notre équipe pédagogique",
  },
  {
    id: 3,
    title: "Olympiades Scientifiques",
    date: "5 Avril 2024",
    category: "Académique",
    image: "/placeholder.svg?height=200&width=300",
    description: "Compétition inter-classes en mathématiques, physique et sciences naturelles",
  },
]

// Add PerformanceMonitor at the top of the component
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <PerformanceMonitor />
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section - Keep as is for above-fold content */}
        <section className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <HeroSlider />
        </section>

        {/* Wrap sections in LazySection for performance */}
        <LazySection>
          <StatsSection />
        </LazySection>

        <LazySection>
          {/* Education Levels with optimized images */}
          <section className="py-12 lg:py-20 bg-white">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 lg:mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 gradient-text font-amiri">
                  مراحل التعليم
                </h2>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">Nos Cycles d'Enseignement</h3>
                <p className="text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto">
                  De la maternelle au secondaire, nous accompagnons chaque élève dans son parcours éducatif avec
                  excellence et bienveillance
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {educationLevels.map((level, index) => (
                  <Card
                    key={level.title}
                    className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 scale-on-hover"
                  >
                    <div className="relative">
                      <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                        <OptimizedImage
                          src={level.image || "/placeholder.svg"}
                          alt={level.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-r ${level.color} opacity-80`} />
                        <div className="absolute inset-0 flex items-center justify-center text-white text-center">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold font-amiri mb-2">{level.arabicTitle}</h3>
                            <h4 className="text-lg sm:text-xl font-semibold">{level.title}</h4>
                            <p className="text-sm mt-2 opacity-90">{level.age}</p>
                          </div>
                        </div>
                      </div>

                      <CardContent className="p-6 lg:p-8">
                        <p className="text-muted-foreground mb-6 leading-relaxed text-sm sm:text-base">
                          {level.description}
                        </p>

                        <div className="space-y-2 mb-6">
                          {level.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>

                        <Link href={level.href}>
                          <Button className="w-full bg-green-600 hover:bg-green-700 transition-colors">
                            Découvrir ce cycle
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </Link>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </LazySection>

        <LazySection>
          <EnhancedFeatures />
        </LazySection>

        {/* Recent Events Preview */}
        <LazySection>
          <section className="py-12 lg:py-20 bg-gradient-to-br from-gray-50 to-green-50">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 lg:mb-12">
                <div className="mb-4 sm:mb-0">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 lg:mb-4 gradient-text font-amiri">
                    أحدث الفعاليات
                  </h2>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">Événements Récents</h3>
                  <p className="text-muted-foreground">Découvrez les dernières actualités de notre complexe</p>
                </div>
                <Link href="/events" className="hidden sm:block">
                  <Button variant="outline" size="lg" className="bg-transparent">
                    Tous les événements
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {recentEvents.map((event, index) => (
                  <Card
                    key={event.id}
                    className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                  >
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                          {event.category}
                        </span>
                      </div>
                      {event.featured && (
                        <div className="absolute top-4 right-4">
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold mb-3 group-hover:text-green-600 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-8 sm:hidden">
                <Link href="/events">
                  <Button variant="outline">
                    Voir tous les événements
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </LazySection>

        {/* Testimonials */}
        <LazySection>
          <TestimonialsSection />
        </LazySection>

        {/* Location */}
        <LazySection>
          <section className="py-12 lg:py-20 bg-white">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12 lg:mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 gradient-text font-amiri">
                  موقعنا
                </h2>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">Nous Trouver</h3>
                <p className="text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto">
                  Situé au cœur de Kousseri, notre complexe est facilement accessible et dispose d'un environnement
                  propice à l'apprentissage
                </p>
              </div>

              <LocationMap />
            </div>
          </section>
        </LazySection>

        {/* CTA Section */}
        <LazySection>
          <section className="py-12 lg:py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white islamic-pattern relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20" />
            <div className="px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 font-amiri">
                انضموا إلى مجتمعنا التعليمي
              </h2>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4">Rejoignez Notre Communauté Éducative</h3>
              <p className="text-base lg:text-lg mb-6 lg:mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
                Inscrivez votre enfant dans notre complexe et offrez-lui une éducation de qualité qui allie excellence
                académique et valeurs islamiques authentiques
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg">
                  Demander des informations
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-green-600 px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg bg-transparent"
                >
                  Planifier une visite
                </Button>
              </div>
            </div>
          </section>
        </LazySection>
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white py-12 lg:py-16 transition-all duration-300">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white p-1">
                  <Image src="/logo.png" alt="Logo" fill className="object-contain" />
                </div>
                <div>
                  <span className="font-bold text-lg">Groupe Scolaire Bilingue La Réforme</span>
                  <p className="text-sm text-gray-400">Kousseri</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Une éducation de qualité basée sur les valeurs islamiques dans un environnement moderne et bienveillant.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-green-400">Cycles d'Enseignement</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link href="/maternelle" className="hover:text-white transition-colors">
                    Maternelle (3-5 ans)
                  </Link>
                </li>
                <li>
                  <Link href="/primaire" className="hover:text-white transition-colors">
                    Primaire (6-11 ans)
                  </Link>
                </li>
                <li>
                  <Link href="/secondaire" className="hover:text-white transition-colors">
                    Secondaire (12-18 ans)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-green-400">Liens Utiles</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link href="/events" className="hover:text-white transition-colors">
                    Événements
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-white transition-colors">
                    Espace Parents
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-white transition-colors">
                    Administration
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-green-400">Contact</h3>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>Amchidire, 100m après le domicile du maire</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>+237 695 006 279  <br></br>+237 677 636 099</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span>contact@grpescolbilreforme.cm</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Alhadji Ali G. - Tous droits réservés.</p>
            {/* <p className="mt-2">Alhadji Ali G.</p> */}
          </div>
        </div>
      </footer>
    </div>
  )
}
