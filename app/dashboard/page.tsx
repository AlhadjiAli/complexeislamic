"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/components/auth-provider"
import {
  BookOpen,
  Calendar,
  Award,
  Bell,
  Download,
  Eye,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"

const studentStats = {
  attendance: 95,
  grades: 85,
  assignments: 12,
  completed: 10,
  upcoming: 3,
  notifications: 5,
}

const recentGrades = [
  { subject: "Mathématiques", grade: "18/20", date: "15 Mars 2024", status: "excellent" },
  { subject: "Français", grade: "16/20", date: "12 Mars 2024", status: "good" },
  { subject: "Sciences Islamiques", grade: "19/20", date: "10 Mars 2024", status: "excellent" },
  { subject: "Anglais", grade: "14/20", date: "8 Mars 2024", status: "average" },
]

const upcomingEvents = [
  { title: "Examen de Mathématiques", date: "20 Mars 2024", type: "exam" },
  { title: "Concours de Récitation", date: "25 Mars 2024", type: "event" },
  { title: "Réunion Parents-Professeurs", date: "30 Mars 2024", type: "meeting" },
]

const assignments = [
  { title: "Devoir de Français", subject: "Français", dueDate: "18 Mars 2024", status: "pending" },
  { title: "Exercices de Mathématiques", subject: "Mathématiques", dueDate: "22 Mars 2024", status: "completed" },
  { title: "Recherche en Sciences", subject: "Sciences", dueDate: "25 Mars 2024", status: "pending" },
]

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Accès non autorisé</h1>
          <Link href="/login">
            <Button>Se connecter</Button>
          </Link>
        </div>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-green-600 bg-green-100"
      case "good":
        return "text-blue-600 bg-blue-100"
      case "average":
        return "text-yellow-600 bg-yellow-100"
      case "completed":
        return "text-green-600 bg-green-100"
      case "pending":
        return "text-orange-600 bg-orange-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="transition-all duration-300 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Bienvenue, {user.name}</h1>
                <p className="text-gray-600 mt-1">
                  Tableau de bord {user.role === "student" ? "Élève" : user.role === "parent" ? "Parent" : "Enseignant"}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger Bulletin
                </Button>
                <div className="relative">
                  <Button variant="ghost" size="sm">
                    <Bell className="h-5 w-5" />
                  </Button>
                  {studentStats.notifications > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-red-500">
                      {studentStats.notifications}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Assiduité</p>
                    <p className="text-2xl font-bold text-green-600">{studentStats.attendance}%</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <Progress value={studentStats.attendance} className="mt-3" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Moyenne Générale</p>
                    <p className="text-2xl font-bold text-blue-600">{studentStats.grades}%</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <Progress value={studentStats.grades} className="mt-3" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Devoirs</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {studentStats.completed}/{studentStats.assignments}
                    </p>
                  </div>
                  <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {studentStats.assignments - studentStats.completed} en attente
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Événements</p>
                    <p className="text-2xl font-bold text-orange-600">{studentStats.upcoming}</p>
                  </div>
                  <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Cette semaine</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Grades */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-green-600" />
                    <span>Notes Récentes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentGrades.map((grade, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium">{grade.subject}</h3>
                          <p className="text-sm text-gray-500">{grade.date}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge className={getStatusColor(grade.status)}>
                            {grade.status === "excellent" ? "Excellent" : grade.status === "good" ? "Bien" : "Moyen"}
                          </Badge>
                          <span className="text-lg font-bold">{grade.grade}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    <Eye className="h-4 w-4 mr-2" />
                    Voir toutes les notes
                  </Button>
                </CardContent>
              </Card>

              {/* Assignments */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    <span>Devoirs et Travaux</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {assignments.map((assignment, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-medium">{assignment.title}</h3>
                          <p className="text-sm text-gray-500">{assignment.subject}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-500">À rendre le {assignment.dueDate}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge className={getStatusColor(assignment.status)}>
                            {assignment.status === "completed" ? "Terminé" : "En attente"}
                          </Badge>
                          {assignment.status === "pending" && <Button size="sm">Commencer</Button>}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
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
                      <div key={index} className="flex items-start space-x-3">
                        <div
                          className={`w-3 h-3 rounded-full mt-2 ${
                            event.type === "exam"
                              ? "bg-red-500"
                              : event.type === "event"
                                ? "bg-green-500"
                                : "bg-blue-500"
                          }`}
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{event.title}</h4>
                          <p className="text-xs text-gray-500">{event.date}</p>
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

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Actions Rapides</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contacter un Professeur
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger Emploi du Temps
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Demander Rendez-vous
                  </Button>
                  <Link href="/contact">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Signaler un Problème
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Profile Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Mon Profil</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white text-xl font-bold">{user.name.charAt(0)}</span>
                    </div>
                    <h3 className="font-medium">{user.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                    {user.level && (
                      <Badge variant="secondary" className="mt-2">
                        {user.level}
                      </Badge>
                    )}
                    <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                      Modifier le Profil
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
