import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, BookOpen, Users, Trophy, Target } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const streams = [
  {
    name: "Série A (Littéraire)",
    description: "Formation approfondie en lettres, langues et sciences humaines avec spécialisation islamique",
    subjects: ["Français", "Arabe", "Anglais", "Histoire-Géographie", "Philosophie", "Sciences Islamiques"],
    careers: ["Enseignement", "Journalisme", "Diplomatie", "Sciences Islamiques", "Traduction"],
  },
  {
    name: "Série C (Scientifique)",
    description: "Formation solide en mathématiques et sciences pour les futurs ingénieurs et médecins",
    subjects: ["Mathématiques", "Physique", "Chimie", "SVT", "Français", "Arabe", "Anglais"],
    careers: ["Médecine", "Ingénierie", "Pharmacie", "Recherche Scientifique", "Technologies"],
  },
  {
    name: "Série D (Sciences Expérimentales)",
    description: "Accent sur les sciences de la vie et de la terre avec applications pratiques",
    subjects: ["SVT", "Mathématiques", "Physique", "Chimie", "Français", "Arabe"],
    careers: ["Médecine", "Biologie", "Agronomie", "Environnement", "Recherche Médicale"],
  },
]

const results = [
  { exam: "BEPC 2023", rate: "96%", description: "Brevet d'Études du Premier Cycle" },
  { exam: "Probatoire 2023", rate: "94%", description: "Examen de passage en Terminale" },
  { exam: "Baccalauréat 2023", rate: "92%", description: "Diplôme de fin d'études secondaires" },
  { exam: "Concours Grandes Écoles", rate: "85%", description: "Admissions dans les universités prestigieuses" },
]

const activities = [
  {
    title: "Club de Débat Islamique",
    description: "Développement de l'éloquence et de l'argumentation sur des sujets islamiques contemporains",
    participants: "25 élèves",
  },
  {
    title: "Olympiades Scientifiques",
    description: "Compétitions nationales et internationales en mathématiques, physique et chimie",
    participants: "40 élèves",
  },
  {
    title: "Journal du Lycée",
    description: "Rédaction et publication d'un journal scolaire bilingue français-arabe",
    participants: "15 élèves",
  },
  {
    title: "Club Environnement",
    description: "Sensibilisation écologique et projets de développement durable selon l'Islam",
    participants: "30 élèves",
  },
]

export default function SecondairePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 to-indigo-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">12-18 ans</Badge>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">الثانوي</h1>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Lycée Islamique</h2>
                  <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8">
                    L'excellence académique au service de la formation des futurs leaders musulmans. Préparation
                    rigoureuse aux examens officiels et à l'enseignement supérieur avec un encadrement personnalisé.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                        Inscrire Mon Enfant
                      </Button>
                    </Link>
                    <Button size="lg" variant="outline">
                      Découvrir les Filières
                    </Button>
                  </div>
                </div>
                <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/placeholder.svg?height=500&width=600"
                    alt="Lycée Islamique"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">نتائجنا المتميزة</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Nos Résultats d'Excellence</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Des performances exceptionnelles qui témoignent de la qualité de notre enseignement
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {results.map((result, index) => (
                <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trophy className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="text-3xl font-bold text-purple-600 mb-2">{result.rate}</div>
                    <h3 className="font-semibold mb-2">{result.exam}</h3>
                    <p className="text-sm text-muted-foreground">{result.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Streams */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">الشعب الدراسية</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Nos Filières d'Excellence</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Trois filières adaptées aux aspirations et talents de chaque élève
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {streams.map((stream, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                >
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl text-center">{stream.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-6 leading-relaxed">{stream.description}</p>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Matières Principales :</h4>
                      <div className="flex flex-wrap gap-2">
                        {stream.subjects.map((subject, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Débouchés :</h4>
                      <div className="space-y-2">
                        {stream.careers.map((career, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{career}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Activities */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">الأنشطة اللاصفية</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Activités Parascolaires</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Des activités enrichissantes qui complètent la formation académique
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {activities.map((activity, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="h-6 w-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-lg font-bold">{activity.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {activity.participants}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{activity.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Preparation */}
        <section className="py-16 bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-amiri">التحضير للمستقبل</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Préparation à l'Avenir</h3>

              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                  <CardContent className="p-8 text-center">
                    <GraduationCap className="h-12 w-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-4">Orientation Universitaire</h4>
                    <p className="leading-relaxed">
                      Accompagnement personnalisé dans le choix des filières universitaires et des grandes écoles.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                  <CardContent className="p-8 text-center">
                    <Target className="h-12 w-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-4">Préparation Concours</h4>
                    <p className="leading-relaxed">
                      Entraînement intensif aux concours d'entrée des grandes écoles et universités prestigieuses.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                  <CardContent className="p-8 text-center">
                    <BookOpen className="h-12 w-12 mx-auto mb-4" />
                    <h4 className="text-xl font-bold mb-4">Formation Leadership</h4>
                    <p className="leading-relaxed">
                      Développement des compétences de leadership et de la personnalité islamique authentique.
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
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">اصنع مستقبلك</h2>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Forgez Votre Avenir</h3>
            <p className="text-lg mb-8 text-muted-foreground max-w-2xl mx-auto">
              Rejoignez notre lycée islamique et préparez-vous à exceller dans vos études supérieures et votre vie
              professionnelle
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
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
