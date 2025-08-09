"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-provider"
import {
  Users,
  BookOpen,
  Calendar,
  Settings,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  UserPlus,
  Download,
  Eye,
} from "lucide-react"
import Link from "next/link"

const adminStats = {
  totalStudents: 487,
  totalTeachers: 45,
  totalClasses: 24,
  revenue: 125000,
  pendingApplications: 12,
  upcomingEvents: 8,
}

const recentActivities = [
  { type: "enrollment", message: "Nouvelle inscription: Fatima Al-Zahra", time: "Il y a 2h", status: "success" },
  { type: "payment", message: "Paiement reçu: 50,000 FCFA", time: "Il y a 3h", status: "success" },
  { type: "event", message: "Événement créé: Concours de Récitation", time: "Il y a 5h", status: "info" },
  { type: "alert", message: "Absence prolongée: Ahmed Hassan", time: "Il y a 1j", status: "warning" },
]

const pendingTasks = [
  { task: "Valider 5 nouvelles inscriptions", priority: "high", dueDate: "Aujourd'hui" },
  { task: "Préparer rapport mensuel", priority: "medium", dueDate: "Demain" },
  { task: "Organiser réunion pédagogique", priority: "low", dueDate: "Cette semaine" },
  { task: "Mettre à jour emplois du temps", priority: "high", dueDate: "Urgent" },
]

const quickStats = [
  { label: "Présence Aujourd'hui", value: "92%", change: "+2%", trend: "up" },
  { label: "Nouveaux Élèves", value: "12", change: "+5", trend: "up" },
  { label: "Événements ce Mois", value: "8", change: "=", trend: "stable" },
  { label: "Satisfaction Parents", value: "96%", change: "+1%", trend: "up" },
]

export default function AdminPage() {
  const { user } = useAuth()

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Accès Administrateur Requis</h1>
          <Link href="/login">
            <Button>Se connecter</Button>
          </Link>
        </div>
      </div>
    )
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Clock className="h-4 w-4 text-blue-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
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
                <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord Administrateur</h1>
                <p className="text-gray-600 mt-1">Complexe Islamique - Kousseri</p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Rapport Mensuel
                </Button>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Nouvelle Inscription
                </Button>
              </div>
            </div>
          </div>

          {/* Main Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Élèves</p>
                    <p className="text-3xl font-bold text-blue-600">{adminStats.totalStudents}</p>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <p className="text-xs text-green-600 mt-2">+12 ce mois</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Enseignants</p>
                    <p className="text-3xl font-bold text-green-600">{adminStats.totalTeachers}</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <p className="text-xs text-green-600 mt-2">+2 ce mois</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Classes</p>
                    <p className="text-3xl font-bold text-purple-600">{adminStats.totalClasses}</p>
                  </div>
                  <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Stable</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Revenus (FCFA)</p>
                    <p className="text-3xl font-bold text-orange-600">{adminStats.revenue.toLocaleString()}</p>
                  </div>
                  <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
                <p className="text-xs text-green-600 mt-2">+8% ce mois</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {quickStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-600">{stat.label}</p>
                      <p className="text-xl font-bold">{stat.value}</p>
                    </div>
                    <div
                      className={`flex items-center text-xs ${
                        stat.trend === "up"
                          ? "text-green-600"
                          : stat.trend === "down"
                            ? "text-red-600"
                            : "text-gray-600"
                      }`}
                    >
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activities */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Activités Récentes</span>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Voir Tout
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        {getStatusIcon(activity.status)}
                        <div className="flex-1">
                          <p className="text-sm font-medium">{activity.message}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Management Tools */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Outils de Gestion</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <Users className="h-6 w-6 mb-2" />
                      <span className="text-xs">Élèves</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <BookOpen className="h-6 w-6 mb-2" />
                      <span className="text-xs">Enseignants</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <Calendar className="h-6 w-6 mb-2" />
                      <span className="text-xs">Emplois du Temps</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <FileText className="h-6 w-6 mb-2" />
                      <span className="text-xs">Rapports</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <DollarSign className="h-6 w-6 mb-2" />
                      <span className="text-xs">Finances</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <Settings className="h-6 w-6 mb-2" />
                      <span className="text-xs">Paramètres</span>
                    </Button>
                    <Link href="/events">
                      <Button variant="outline" className="h-20 flex-col w-full bg-transparent">
                        <Calendar className="h-6 w-6 mb-2" />
                        <span className="text-xs">Événements</span>
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" className="h-20 flex-col w-full bg-transparent">
                        <AlertTriangle className="h-6 w-6 mb-2" />
                        <span className="text-xs">Support</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Pending Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-orange-600" />
                    <span>Tâches en Attente</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingTasks.map((task, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm font-medium">{task.task}</p>
                          <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                        </div>
                        <p className="text-xs text-gray-500">{task.dueDate}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                    Voir Toutes les Tâches
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Actions Rapides</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start bg-green-600 hover:bg-green-700">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Nouvelle Inscription
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Calendar className="h-4 w-4 mr-2" />
                    Créer Événement
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Générer Rapport
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Settings className="h-4 w-4 mr-2" />
                    Paramètres Système
                  </Button>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card>
                <CardHeader>
                  <CardTitle>État du Système</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Base de Données</span>
                      <Badge className="bg-green-100 text-green-800">Opérationnel</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Serveur Web</span>
                      <Badge className="bg-green-100 text-green-800">Opérationnel</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sauvegarde</span>
                      <Badge className="bg-yellow-100 text-yellow-800">En cours</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Dernière MAJ</span>
                      <span className="text-xs text-gray-500">Il y a 2h</span>
                    </div>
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
