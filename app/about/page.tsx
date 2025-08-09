import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Award, BookOpen, Heart, Target, Eye, History, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const stats = [
  { icon: Users, value: "500+", label: "Élèves", description: "De la maternelle au secondaire" },
  { icon: BookOpen, value: "45+", label: "Enseignants", description: "Qualifiés et expérimentés" },
  { icon: Award, value: "15+", label: "Années", description: "D'excellence éducative" },
  { icon: Star, value: "98%", label: "Réussite", description: "Aux examens officiels" },
]

const values = [
  {
    icon: BookOpen,
    title: "Excellence Académique",
    description:
      "Nous visons l'excellence dans tous les domaines d'apprentissage, alliant rigueur académique et épanouissement personnel.",
  },
  {
    icon: Heart,
    title: "Valeurs Islamiques",
    description:
      "L'enseignement des valeurs islamiques authentiques guide notre approche éducative et forme le caractère de nos élèves.",
  },
  {
    icon: Users,
    title: "Communauté Bienveillante",
    description:
      "Nous créons un environnement familial où chaque élève se sent valorisé, respecté et encouragé à donner le meilleur de lui-même.",
  },
  {
    icon: Target,
    title: "Innovation Pédagogique",
    description:
      "Nous adoptons des méthodes d'enseignement modernes tout en préservant les fondements de l'éducation islamique traditionnelle.",
  },
]

const team = [
  {
    name: "Dr. Ahmed Al-Mansouri",
    role: "Directeur Général",
    speciality: "Éducation Islamique",
    experience: "20 ans d'expérience",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Docteur en Sciences Islamiques, spécialisé dans l'éducation moderne basée sur les valeurs islamiques.",
  },
  {
    name: "Mme Fatima Bint Omar",
    role: "Directrice Pédagogique",
    speciality: "Pédagogie Moderne",
    experience: "15 ans d'expérience",
    image: "/placeholder.svg?height=300&width=300",
    description: "Experte en méthodes pédagogiques innovantes et en développement curriculaire islamique.",
  },
  {
    name: "M. Ibrahim Hassan",
    role: "Coordinateur Académique",
    speciality: "Sciences & Mathématiques",
    experience: "12 ans d'expérience",
    image: "/placeholder.svg?height=300&width=300",
    description: "Ingénieur et éducateur, spécialisé dans l'enseignement des sciences avec une approche islamique.",
  },
  {
    name: "Mme Aisha Moussa",
    role: "Responsable Maternelle",
    speciality: "Petite Enfance",
    experience: "10 ans d'expérience",
    image: "/placeholder.svg?height=300&width=300",
    description: "Spécialisée dans l'éveil islamique et le développement de la petite enfance.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">من نحن</h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">À Propos de l'Institution</h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Depuis plus de 15 ans, l'institution s'engage à offrir une éducation de qualité qui allie excellence
                académique et valeurs islamiques authentiques, formant ainsi les leaders musulmans de demain.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-2">{stat.value}</div>
                    <h3 className="font-semibold mb-2">{stat.label}</h3>
                    <p className="text-sm text-muted-foreground">{stat.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Target className="h-8 w-8" />
                    <span>Notre Mission</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg leading-relaxed">
                    Former des citoyens musulmans exemplaires, dotés d'une solide formation académique et spirituelle,
                    capables de contribuer positivement au développement de leur communauté et de leur nation, tout en
                    préservant leur identité islamique.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Eye className="h-8 w-8" />
                    <span>Notre Vision</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg leading-relaxed">
                    Être l'institution éducative islamique de référence en Afrique Centrale, reconnue pour son
                    excellence pédagogique, ses valeurs authentiques et sa contribution à l'épanouissement des
                    générations futures.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">قيمنا الأساسية</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Nos Valeurs Fondamentales</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Les principes qui guident notre action éducative et façonnent l'identité de notre établissement
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <value.icon className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">تاريخنا</h2>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4">Notre Histoire</h3>
              </div>

              <div className="space-y-8">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <History className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-3">2009 - Fondation</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Création du Complexe Islamique de Kousseri avec une vision claire : offrir une éducation
                          islamique de qualité dans la région de l'Extrême-Nord du Cameroun. Ouverture avec 50 élèves et
                          8 enseignants.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-3">2015 - Expansion</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Extension du complexe avec l'ajout du cycle secondaire et la construction de nouveaux
                          bâtiments. L'effectif atteint 200 élèves avec une équipe pédagogique renforcée de 25
                          enseignants.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-3">2020 - Reconnaissance</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Obtention de la reconnaissance officielle du Ministère de l'Éducation et premiers résultats
                          exceptionnels aux examens officiels avec un taux de réussite de 95% au BEPC et 92% au
                          Baccalauréat.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Star className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-3">2024 - Excellence Continue</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Aujourd'hui, l'institution accueille plus de 500 élèves et compte 45 enseignants qualifiés.
                          Nous continuons d'innover tout en préservant nos valeurs fondamentales.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">فريقنا القيادي</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Notre Équipe Dirigeante</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Des professionnels dévoués et expérimentés qui guident notre mission éducative
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                >
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-2">{member.name}</h3>
                    <Badge variant="secondary" className="mb-2">
                      {member.role}
                    </Badge>
                    <p className="text-sm text-green-600 font-medium mb-2">{member.speciality}</p>
                    <p className="text-xs text-muted-foreground mb-3">{member.experience}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-amiri">انضموا إلينا</h2>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Rejoignez Notre Famille</h3>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Découvrez comment nous pouvons accompagner votre enfant dans son parcours éducatif et spirituel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  Nous Contacter
                </Button>
              </Link>
              <Link href="/events">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-green-600 bg-transparent"
                >
                  Nos Événements
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
