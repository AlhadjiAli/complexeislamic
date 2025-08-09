import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Users, Clock, Search, Filter, Star } from "lucide-react"
import Image from "next/image"

const events = [
  {
    id: 1,
    title: "Concours National de Récitation du Coran",
    date: "15 Mars 2024",
    time: "14h00 - 17h00",
    location: "Auditorium Principal",
    category: "Religieux",
    level: "Tous niveaux",
    participants: "150 élèves",
    image: "/placeholder.svg?height=300&width=400",
    description:
      "Compétition annuelle de mémorisation et récitation du Saint Coran avec participation de tous les cycles. Prix et récompenses pour les meilleurs récitateurs.",
    featured: true,
    status: "À venir",
  },
  {
    id: 2,
    title: "Journée Portes Ouvertes 2024",
    date: "22 Mars 2024",
    time: "9h00 - 16h00",
    location: "Tout le complexe",
    category: "Événement",
    level: "Familles",
    participants: "300 visiteurs",
    image: "/placeholder.svg?height=300&width=400",
    description:
      "Découvrez nos installations, rencontrez notre équipe pédagogique et assistez à des démonstrations d'activités scolaires. Inscriptions ouvertes sur place.",
    featured: true,
    status: "À venir",
  },
  {
    id: 3,
    title: "Olympiades Scientifiques Inter-Écoles",
    date: "5 Avril 2024",
    time: "8h00 - 15h00",
    location: "Laboratoires de Sciences",
    category: "Académique",
    level: "Secondaire",
    participants: "80 élèves",
    image: "/placeholder.svg?height=300&width=400",
    description:
      "Compétition régionale en mathématiques, physique, chimie et SVT. Nos élèves représentent fièrement notre établissement.",
    featured: false,
    status: "À venir",
  },
  {
    id: 4,
    title: "Célébration du Mawlid Nabawi",
    date: "28 Février 2024",
    time: "10h00 - 12h00",
    location: "Cour d'honneur",
    category: "Religieux",
    level: "Tous niveaux",
    participants: "500 élèves",
    image: "/placeholder.svg?height=300&width=400",
    description:
      "Commémoration de la naissance du Prophète Muhammad (PSL) avec récitations, chants religieux et conférences adaptées à chaque âge.",
    featured: false,
    status: "Terminé",
  },
  {
    id: 5,
    title: "Exposition des Projets d'Élèves",
    date: "18 Janvier 2024",
    time: "14h00 - 17h00",
    location: "Hall d'exposition",
    category: "Académique",
    level: "Primaire & Secondaire",
    participants: "200 élèves",
    image: "/placeholder.svg?height=300&width=400",
    description:
      "Présentation des projets scientifiques, artistiques et culturels réalisés par nos élèves tout au long de l'année scolaire.",
    featured: false,
    status: "Terminé",
  },
  {
    id: 6,
    title: "Tournoi Sportif Inter-Classes",
    date: "12 Décembre 2023",
    time: "8h00 - 16h00",
    location: "Terrain de sport",
    category: "Sportif",
    level: "Tous niveaux",
    participants: "400 élèves",
    image: "/placeholder.svg?height=300&width=400",
    description:
      "Compétitions sportives variées : football, basketball, course à pied, et jeux traditionnels. Esprit d'équipe et fair-play à l'honneur.",
    featured: false,
    status: "Terminé",
  },
]

const categories = ["Tous", "Religieux", "Académique", "Sportif", "Événement", "Culturel"]
const levels = ["Tous", "Maternelle", "Primaire", "Secondaire", "Familles"]

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">فعالياتنا</h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Nos Événements</h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Découvrez la richesse de la vie scolaire au Complexe Islamique à travers nos événements éducatifs,
                culturels, sportifs et religieux qui rythment l'année scolaire.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-white border-b">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-6 items-center">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Rechercher un événement..." className="pl-10" />
                </div>

                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Catégorie:</span>
                  </div>
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={category === "Tous" ? "default" : "outline"}
                      size="sm"
                      className={category === "Tous" ? "bg-green-600 hover:bg-green-700" : ""}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Events */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center space-x-2 mb-8">
                <Star className="h-6 w-6 text-yellow-500 fill-current" />
                <h2 className="text-2xl lg:text-3xl font-bold">Événements à la Une</h2>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {events
                  .filter((event) => event.featured)
                  .map((event) => (
                    <Card
                      key={event.id}
                      className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 flex space-x-2">
                          <Badge className="bg-green-600 text-white">{event.category}</Badge>
                          <Badge variant="secondary">{event.status}</Badge>
                        </div>
                        {event.featured && (
                          <div className="absolute top-4 right-4">
                            <Star className="h-6 w-6 text-yellow-400 fill-current" />
                          </div>
                        )}
                      </div>
                      <CardContent className="p-8">
                        <h3 className="text-2xl font-bold mb-4 hover:text-green-600 transition-colors">
                          {event.title}
                        </h3>

                        <div className="grid sm:grid-cols-2 gap-4 mb-6 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4" />
                            <span>{event.participants}</span>
                          </div>
                        </div>

                        <p className="text-muted-foreground leading-relaxed mb-6">{event.description}</p>

                        <div className="flex justify-between items-center">
                          <Badge variant="outline">{event.level}</Badge>
                          <Button className="bg-green-600 hover:bg-green-700">En savoir plus</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* All Events */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl lg:text-3xl font-bold mb-8">Tous les Événements</h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.map((event) => (
                  <Card
                    key={event.id}
                    className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 scale-on-hover"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge
                          className={`${
                            event.status === "À venir"
                              ? "bg-green-600"
                              : event.status === "En cours"
                                ? "bg-blue-600"
                                : "bg-gray-600"
                          } text-white`}
                        >
                          {event.status}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge variant="secondary">{event.category}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold mb-3 hover:text-green-600 transition-colors line-clamp-2">
                        {event.title}
                      </h3>

                      <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>{event.participants}</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                        {event.description}
                      </p>

                      <div className="flex justify-between items-center">
                        <Badge variant="outline" className="text-xs">
                          {event.level}
                        </Badge>
                        <Button size="sm" variant="outline">
                          Détails
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Calendar Section */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 gradient-text font-amiri">التقويم الشهري</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Calendrier Mensuel</h3>
              <p className="text-lg text-muted-foreground mb-8">Restez informés de tous nos événements à venir</p>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="text-center text-muted-foreground">
                    <Calendar className="h-16 w-16 mx-auto mb-4" />
                    <p className="text-lg">Calendrier interactif à venir</p>
                    <p className="text-sm">Consultez notre planning détaillé des événements</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <div className="px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-amiri">ابقوا على اطلاع</h2>
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Restez Informés</h3>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Inscrivez-vous à notre newsletter pour recevoir les dernières actualités et événements du complexe
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                placeholder="Votre adresse email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Button variant="secondary" size="lg">
                S'inscrire
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
