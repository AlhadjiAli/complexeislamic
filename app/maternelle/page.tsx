import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Baby, Heart, Palette, Music, BookOpen, Users, Clock, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const features = [
  {
    icon: Heart,
    title: "Éveil Islamique",
    description:
      "Introduction douce aux valeurs islamiques à travers des histoires, des chants et des activités ludiques adaptées à l'âge.",
  },
  {
    icon: Palette,
    title: "Activités Créatives",
    description: "Développement de la créativité par le dessin, la peinture, le modelage et les activités manuelles.",
  },
  {
    icon: Music,
    title: "Expression Artistique",
    description: "Chants islamiques, comptines éducatives et activités musicales pour développer l'expression orale.",
  },
  {
    icon: BookOpen,
    title: "Pré-lecture",
    description: "Initiation à la lecture en français et en arabe avec des méthodes adaptées aux tout-petits.",
  },
  {
    icon: Users,
    title: "Socialisation",
    description: "Apprentissage du vivre ensemble, du partage et du respect mutuel dans un cadre islamique.",
  },
  {
    icon: Baby,
    title: "Développement Moteur",
    description: "Activités physiques et jeux éducatifs pour développer la motricité fine et globale.",
  },
]

const schedule = [
  {
    time: "7h30 - 8h00",
    activity: "Accueil et Jeux Libres",
    description: "Accueil chaleureux et activités d'adaptation",
  },
  {
    time: "8h00 - 8h30",
    activity: "Cercle du Matin",
    description: "Salutations, invocations et présentation de la journée",
  },
  { time: "8h30 - 9h30", activity: "Activités Éducatives", description: "Apprentissages dirigés selon le programme" },
  { time: "9h30 - 10h00", activity: "Récréation", description: "Jeux libres et collation" },
  { time: "10h00 - 11h00", activity: "Éveil Islamique", description: "Histoires des prophètes et valeurs islamiques" },
  { time: "11h00 - 11h30", activity: "Activités Créatives", description: "Arts plastiques et expression artistique" },
  { time: "11h30 - 12h00", activity: "Préparation Sortie", description: "Rangement et préparation au départ" },
]

const testimonials = [
  {
    name: "Mme Aminata Diallo",
    child: "Youssef, 4 ans",
    content:
      "Mon fils s'épanouit pleinement à la maternelle. Il rentre à la maison en récitant des invocations et en parlant de ce qu'il a appris. L'équipe est formidable !",
    rating: 5,
  },
  {
    name: "M. Ibrahim Sow",
    child: "Fatima, 3 ans",
    content:
      "Ma fille était très timide au début, mais grâce à l'attention bienveillante des enseignantes, elle s'est ouverte et participe activement aux activités.",
    rating: 5,
  },
]

export default function MaternellePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">3-5 ans</Badge>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">الروضة</h1>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Maternelle Islamique</h2>
                  <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8">
                    Un environnement bienveillant et stimulant où vos tout-petits découvrent le monde à travers les
                    valeurs islamiques, développent leur personnalité et préparent leur entrée dans le parcours
                    scolaire.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                        Inscrire Mon Enfant
                      </Button>
                    </Link>
                    <Button size="lg" variant="outline">
                      Visiter la Maternelle
                    </Button>
                  </div>
                </div>
                <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/placeholder.svg?height=500&width=600"
                    alt="Maternelle Islamique"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">برنامجنا التعليمي</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Notre Programme Éducatif</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Un programme complet qui respecte le rythme de développement de chaque enfant tout en l'initiant aux
                valeurs islamiques
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <feature.icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">جدولنا اليومي</h2>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4">Programme Quotidien</h3>
                <p className="text-lg text-muted-foreground">
                  Une journée bien structurée qui alterne apprentissages, jeux et moments de détente
                </p>
              </div>

              <div className="space-y-4">
                {schedule.map((item, index) => (
                  <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Clock className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                            <h3 className="text-lg font-bold">{item.activity}</h3>
                            <Badge variant="outline" className="w-fit">
                              {item.time}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">شهادات الأولياء</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Témoignages de Parents</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-6 leading-relaxed">"{testimonial.content}"</p>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">Parent de {testimonial.child}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <div className="px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-amiri">ابدأ رحلة طفلك معنا</h2>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Commencez l'Aventure de Votre Enfant</h3>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Offrez à votre enfant un départ solide dans la vie avec notre programme de maternelle islamique
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  Demander une Inscription
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  Espace Parents
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
