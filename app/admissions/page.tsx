"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AdmissionForm } from "@/components/forms/admission-form"
import { UserPlus, FileText, Calendar, CheckCircle, AlertCircle, Download, Phone, Mail } from "lucide-react"

const admissionSteps = [
  {
    step: 1,
    title: "Pré-inscription en ligne",
    description: "Remplissez le formulaire de demande d'admission",
    icon: UserPlus,
    status: "active",
  },
  {
    step: 2,
    title: "Dossier complet",
    description: "Soumettez tous les documents requis",
    icon: FileText,
    status: "pending",
  },
  {
    step: 3,
    title: "Entretien",
    description: "Rencontrez notre équipe pédagogique",
    icon: Calendar,
    status: "pending",
  },
  {
    step: 4,
    title: "Confirmation",
    description: "Recevez la décision d'admission",
    icon: CheckCircle,
    status: "pending",
  },
]

const requiredDocuments = [
  "Acte de naissance de l'enfant",
  "Bulletin scolaire de l'année précédente",
  "Certificat médical récent",
  "2 photos d'identité récentes",
  "Copie de la carte d'identité des parents",
  "Justificatif de domicile",
  "Certificat de transfert (si applicable)",
]

const tuitionFees = [
  { level: "Maternelle", monthly: "25,000", annual: "275,000", registration: "50,000" },
  { level: "Primaire", monthly: "30,000", annual: "330,000", registration: "60,000" },
  { level: "Secondaire", monthly: "40,000", annual: "440,000", registration: "80,000" },
]

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">التسجيل</h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Admissions</h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Rejoignez notre communauté éducative islamique et offrez à votre enfant une éducation d'excellence
                alliant savoir moderne et valeurs spirituelles.
              </p>
            </div>
          </div>
        </section>

        {/* Admission Process */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Processus d'Admission</h2>
                <p className="text-lg text-muted-foreground">Suivez ces étapes simples pour inscrire votre enfant</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {admissionSteps.map((step, index) => (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
                    <CardContent className="pt-8 pb-6">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                          step.status === "active" ? "bg-green-600 text-white" : "bg-green-100 text-green-600"
                        }`}
                      >
                        <step.icon className="h-8 w-8" />
                      </div>
                      <div className="mb-4">
                        <Badge variant="outline" className="mb-2">
                          Étape {step.step}
                        </Badge>
                        <h3 className="text-lg font-bold">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm">{step.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Admission Form */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Formulaire de Pré-inscription</h2>
                <p className="text-lg text-muted-foreground">
                  Commencez votre demande d'admission en remplissant ce formulaire
                </p>
              </div>

              <AdmissionForm />
            </div>
          </div>
        </section>

        {/* Required Documents */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Documents Requis</h2>
                  <p className="text-muted-foreground mb-8">
                    Préparez ces documents pour compléter votre dossier d'admission
                  </p>

                  <div className="space-y-4">
                    {requiredDocuments.map((doc, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{doc}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900 mb-2">Important</h4>
                        <p className="text-sm text-blue-800">
                          Tous les documents doivent être des originaux ou des copies certifiées conformes. Les
                          documents en langue étrangère doivent être traduits et légalisés.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold mb-6">Frais de Scolarité</h2>
                  <p className="text-muted-foreground mb-8">Tarifs pour l'année scolaire 2024-2025 (en FCFA)</p>

                  <div className="space-y-4">
                    {tuitionFees.map((fee, index) => (
                      <Card key={index} className="border-0 shadow-lg">
                        <CardContent className="p-6">
                          <h3 className="text-xl font-bold mb-4">{fee.level}</h3>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Mensuel</p>
                              <p className="font-bold text-lg">{fee.monthly}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Annuel</p>
                              <p className="font-bold text-lg">{fee.annual}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Inscription</p>
                              <p className="font-bold text-lg">{fee.registration}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="mt-6 p-6 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-900 mb-2">Facilités de Paiement</h4>
                    <ul className="text-sm text-green-800 space-y-1">
                      <li>• Paiement en 3 tranches sans frais</li>
                      <li>• Réduction de 5% pour paiement annuel</li>
                      <li>• Bourses d'excellence disponibles</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact for Admissions */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Besoin d'Aide ?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Notre équipe des admissions est là pour vous accompagner
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Phone className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Appelez-nous</h3>
                    <p className="text-muted-foreground mb-4">
                      Lundi - Vendredi: 8h00 - 17h00
                      <br />
                      Samedi: 8h00 - 12h00
                    </p>
                    <Button className="bg-green-600 hover:bg-green-700">+237 XXX XXX XXX</Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Mail className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Écrivez-nous</h3>
                    <p className="text-muted-foreground mb-4">
                      Réponse garantie sous 24h
                      <br />
                      Service des admissions
                    </p>
                    <Button variant="outline" className="bg-transparent">
                      admissions@complexe-islamique-kousseri.cm
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-12">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 mr-4">
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger la Brochure
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Planifier une Visite
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
