import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Users,
  MessageCircle,
  Heart,
  Share2,
  Calendar,
  BookOpen,
  Award,
  Camera,
  Video,
  FileText,
  Search,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { OptimizedImage } from "@/components/optimized-image"

const communityStats = [
  { label: "Membres Actifs", value: "1,247", icon: Users, color: "text-blue-600 bg-blue-100" },
  { label: "Publications", value: "3,456", icon: MessageCircle, color: "text-green-600 bg-green-100" },
  { label: "Événements", value: "89", icon: Calendar, color: "text-purple-600 bg-purple-100" },
  { label: "Projets", value: "156", icon: BookOpen, color: "text-orange-600 bg-orange-100" },
]

const recentPosts = [
  {
    id: 1,
    author: "Dr. Ahmed Al-Mansouri",
    role: "Directeur",
    avatar: "/placeholder.svg?height=40&width=40",
    content: "Félicitations à nos élèves pour leurs excellents résultats aux examens du premier trimestre ! 🎉",
    image: "/placeholder.svg?height=300&width=500",
    likes: 45,
    comments: 12,
    shares: 8,
    time: "Il y a 2h",
    category: "Actualités",
  },
  {
    id: 2,
    author: "Mme Fatima Bint Omar",
    role: "Enseignante",
    avatar: "/placeholder.svg?height=40&width=40",
    content:
      "Nos élèves de CM2 ont brillamment présenté leurs projets scientifiques aujourd'hui. Quelle fierté de voir leur créativité !",
    likes: 32,
    comments: 8,
    shares: 5,
    time: "Il y a 4h",
    category: "Pédagogie",
  },
  {
    id: 3,
    author: "Association des Parents",
    role: "Parents d'élèves",
    avatar: "/placeholder.svg?height=40&width=40",
    content:
      "Merci à tous les parents qui ont participé à la journée portes ouvertes. Votre engagement fait la différence !",
    video: true,
    likes: 67,
    comments: 23,
    shares: 15,
    time: "Il y a 1j",
    category: "Communauté",
  },
]

const upcomingEvents = [
  {
    title: "Réunion Parents-Professeurs",
    date: "25 Mars 2024",
    time: "14h00",
    participants: 45,
    category: "Réunion",
  },
  {
    title: "Concours de Récitation du Coran",
    date: "30 Mars 2024",
    time: "9h00",
    participants: 120,
    category: "Concours",
  },
  {
    title: "Sortie Éducative - Musée",
    date: "5 Avril 2024",
    time: "8h00",
    participants: 80,
    category: "Sortie",
  },
]

const groups = [
  { name: "Parents Maternelle", members: 156, posts: 234, active: true },
  { name: "Parents Primaire", members: 289, posts: 456, active: true },
  { name: "Parents Secondaire", members: 198, posts: 345, active: true },
  { name: "Équipe Pédagogique", members: 45, posts: 123, active: false },
  { name: "Anciens Élèves", members: 567, posts: 789, active: true },
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">مجتمعنا</h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Notre Communauté</h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Un espace d'échange et de partage pour tous les membres de la famille du Complexe Islamique - parents,
                élèves, enseignants et anciens élèves.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {communityStats.map((stat, index) => (
                  <Card key={index} className="text-center border-0 shadow-lg">
                    <CardContent className="pt-6 pb-4">
                      <div
                        className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-4`}
                      >
                        <stat.icon className="h-6 w-6" />
                      </div>
                      <div className="text-2xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Feed */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Create Post */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold">U</span>
                        </div>
                        <div className="flex-1">
                          <Textarea
                            placeholder="Partagez vos actualités, questions ou félicitations avec la communauté..."
                            className="min-h-[100px] mb-4"
                          />
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <Button variant="ghost" size="sm">
                                <Camera className="h-4 w-4 mr-2" />
                                Photo
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Video className="h-4 w-4 mr-2" />
                                Vidéo
                              </Button>
                              <Button variant="ghost" size="sm">
                                <FileText className="h-4 w-4 mr-2" />
                                Document
                              </Button>
                            </div>
                            <Button className="bg-green-600 hover:bg-green-700">Publier</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Posts Feed */}
                  {recentPosts.map((post) => (
                    <Card key={post.id} className="border-0 shadow-lg">
                      <CardContent className="p-6">
                        {/* Post Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <OptimizedImage
                              src={post.avatar}
                              alt={post.author}
                              width={40}
                              height={40}
                              className="rounded-full"
                            />
                            <div>
                              <h3 className="font-semibold">{post.author}</h3>
                              <p className="text-sm text-muted-foreground">
                                {post.role} • {post.time}
                              </p>
                            </div>
                          </div>
                          <Badge variant="secondary">{post.category}</Badge>
                        </div>

                        {/* Post Content */}
                        <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

                        {/* Post Media */}
                        {post.image && (
                          <div className="mb-4 rounded-lg overflow-hidden">
                            <OptimizedImage
                              src={post.image}
                              alt="Post image"
                              width={500}
                              height={300}
                              className="w-full h-64 object-cover"
                            />
                          </div>
                        )}

                        {post.video && (
                          <div className="mb-4 bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                            <div className="text-center">
                              <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-500">Vidéo de la communauté</p>
                            </div>
                          </div>
                        )}

                        {/* Post Actions */}
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="flex items-center space-x-6">
                            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-600">
                              <Heart className="h-4 w-4 mr-2" />
                              {post.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              {post.comments}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-green-600">
                              <Share2 className="h-4 w-4 mr-2" />
                              {post.shares}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Load More */}
                  <div className="text-center">
                    <Button variant="outline" size="lg">
                      Charger plus de publications
                    </Button>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Search */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input placeholder="Rechercher dans la communauté..." className="pl-10" />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Upcoming Events */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5 text-purple-600" />
                        <span>Événements à Venir</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {upcomingEvents.map((event, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-lg">
                            <h4 className="font-medium text-sm mb-1">{event.title}</h4>
                            <p className="text-xs text-gray-500 mb-2">
                              {event.date} à {event.time}
                            </p>
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-xs">
                                {event.category}
                              </Badge>
                              <span className="text-xs text-gray-500">{event.participants} participants</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Link href="/events">
                        <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                          Voir tous les événements
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>

                  {/* Groups */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Users className="h-5 w-5 text-blue-600" />
                        <span>Groupes</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {groups.map((group, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                          >
                            <div className="flex-1">
                              <h4 className="font-medium text-sm">{group.name}</h4>
                              <p className="text-xs text-gray-500">
                                {group.members} membres • {group.posts} publications
                              </p>
                            </div>
                            <div className={`w-2 h-2 rounded-full ${group.active ? "bg-green-500" : "bg-gray-300"}`} />
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                        <Plus className="h-4 w-4 mr-2" />
                        Créer un Groupe
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Community Guidelines */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Award className="h-5 w-5 text-green-600" />
                        <span>Règles de la Communauté</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm text-gray-600">
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <p>Respectez les valeurs islamiques dans vos échanges</p>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <p>Soyez bienveillants et constructifs</p>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <p>Partagez des contenus appropriés</p>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <p>Respectez la vie privée des autres</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
