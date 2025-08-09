import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Calculator, Globe, Microscope, Palette, Users, Award, Target } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const subjects = [
  {
    icon: BookOpen,
    title: "Langue Française",
    description:
      "Maîtrise de la lecture, écriture et expression orale en français selon le programme officiel camerounais.",
    hours: "6h/semaine",
  },
  {
    icon: BookOpen,
    title: "Langue Arabe",
    description: "Apprentissage de l'arabe classique, lecture du Coran et initiation à la calligraphie arabe.",
    hours: "4h/semaine",
  },
  {
    icon: Calculator,
    title: "Mathématiques",
    description:
      "Développement du raisonnement logique et des compétences en calcul, géométrie et résolution de problèmes.",
    hours: "5h/semaine",
  },
  {
    icon: Microscope,
    title: "Sciences d'Observation",
    description: "Découverte du monde vivant et non-vivant à travers l'observation et l'expérimentation.",
    hours: "3h/semaine",
  },
  {
    icon: Globe,
    title: "Histoire-Géographie",
    description: "Connaissance du Cameroun, de l'Afrique et du monde islamique à travers l'histoire et la géographie.",
    hours: "3h/semaine",
  },
  {
    icon: Palette,
    title: "Éducation Artistique",
    description: "Expression créative à travers les arts plastiques, la musique et les activités manuelles.",
    hours: "2h/semaine",
  },
]

const levels = [
  {
    name: "CP (Cours Préparatoire)",
    age: "6 ans",
    focus: "Apprentissage de la lecture, écriture et calcul de base",
    objectives: ["Maîtrise de l'alphabet français et arabe", "Calcul jusqu'à 100", "Mémorisation de courtes sourates"],
  },
  {
    name: "CE1 (Cours Élémentaire 1)",
    age: "7 ans",
    focus: "Consolidation des acquis et développement de l'autonomie",
    objectives: ["Lecture fluide", "Opérations de base", "Récitation de 10 sourates"],
  },
  {
    name: "CE2 (Cours Élémentaire 2)",
    age: "8 ans",
    focus: "Approfondissement et diversification des apprentissages",
    objectives: ["Expression écrite", "Multiplication et division", "Histoires des prophètes"],
  },
  {
    name: "CM1 (Cours Moyen 1)",
    age: "9 ans",
    focus: "Développement de l'esprit critique et de la recherche",
    objectives: ["Rédaction structurée", "Géométrie avancée", "Fiqh pour enfants"],
  },
  {
    name: "CM2 (Cours Moyen 2)",
    age: "10 ans",
    focus: "Préparation au cycle secondaire",
    objectives: ["Préparation CEP", "Projets de recherche", "Leadership islamique"],
  },
]

const achievements = [
  { icon: Award, value: "95%", label: "Taux de Réussite CEP", description: "Certificat d'Études Primaires" },
  { icon: BookOpen, value: "100%", label: "Maîtrise Lecture", description: "À la fin du CP" },
  { icon: Target, value: "20", label: "Sourates Mémorisées", description: "En moyenne par élève" },
  { icon: Users, value: "15", label: "Élèves par Classe", description: "Encadrement personnalisé" },
]

export default function PrimairePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge className="mb-4 bg-green-100 text-green-700 hover:bg-green-200">6-11 ans</Badge>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">
                    الابتدائي
                  </h1>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">École Primaire Islamique</h2>
                  <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8">
                    Un cycle fondamental où vos enfants acquièrent les compétences essentielles en français, arabe,
                    mathématiques et sciences, tout en développant leur personnalité islamique et leur autonomie.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg" className="bg-green-600 hover:bg-green-700">
                        Inscrire Mon Enfant
                      </Button>
                    </Link>
                    <Button size="lg" variant="outline">
                      Découvrir le Programme
                    </Button>
                  </div>
                </div>
                <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/placeholder.svg?height=500&width=600"
                    alt="École Primaire Islamique"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <achievement.icon className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-2">{achievement.value}</div>
                    <h3 className="font-semibold mb-2">{achievement.label}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Subjects */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">المواد الدراسية</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Nos Matières d'Enseignement</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Un programme équilibré qui respecte le curriculum officiel tout en intégrant l'enseignement islamique
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subjects.map((subject, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <subject.icon className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-lg font-bold">{subject.title}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {subject.hours}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{subject.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Levels */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">المستويات الدراسية</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Nos Niveaux d'Étude</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Progression pédagogique adaptée à chaque tranche d'âge avec des objectifs clairs
              </p>
            </div>

            <div className="space-y-6">
              {levels.map((level, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className="grid lg:grid-cols-3 gap-6">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{level.name}</h3>
                        <Badge className="mb-3">{level.age}</Badge>
                        <p className="text-muted-foreground">{level.focus}</p>
                      </div>
                      <div className="lg:col-span-2">
                        <h4 className="font-semibold mb-3">Objectifs Principaux :</h4>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {level.objectives.map((objective, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{objective}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-16 bg-gradient-to-br from-green-600 to-emerald-600 text-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-amiri">منهجيتنا التعليمية</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Notre Approche Pédagogique</h3>

              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                  <CardContent className="p-8">
                    <BookOpen className="h-12 w-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-4">Pédagogie Active</h4>
                    <p className="leading-relaxed">
                      Méthodes interactives qui placent l'élève au centre de ses apprentissages avec manipulation,
                      expérimentation et découverte guidée.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                  <CardContent className="p-8">
                    <Users className="h-12 w-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-4">Encadrement Personnalisé</h4>
                    <p className="leading-relaxed">
                      Classes à effectif réduit permettant un suivi individualisé et une attention particulière aux
                      besoins de chaque élève.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">ابدأ مستقبل طفلك</h2>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Construisez l'Avenir de Votre Enfant</h3>
            <p className="text-lg mb-8 text-muted-foreground max-w-2xl mx-auto">
              Donnez à votre enfant les bases solides dont il a besoin pour réussir sa scolarité et sa vie
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Demander une Inscription
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline">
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
