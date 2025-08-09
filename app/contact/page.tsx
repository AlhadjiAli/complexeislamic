// page.tsx

import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';

import { ContactForm } from '@/components/forms/contact-form';
import { LocationMap } from '@/components/location-map';
import { Navigation } from '@/components/navigation';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    details: ["Groupe Scolaire Bilingue La Réforme", "Amchidire, 100m après le domicile du maire", "Kousseri, Extrême-Nord, Cameroun"],
  },
  {
    icon: Phone,
    title: "Téléphone",
    details: ["+237 695 006 279", "+237 677 636 099", "WhatsApp: +237 670 882 433"],
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      "contact@grpescolbilreforme.cm",
      "direction@grpescolbilreforme.cm",
      "admissions@grpescolbilreforme.cm",
    ],
  },
  {
    icon: Clock,
    title: "Horaires",
    details: ["Lundi - Vendredi: 7h00 - 17h00", "Samedi: 7h00 - 12h00", "Dimanche: Fermé"],
  },
]

const departments = [
  {
    name: "Direction Générale",
    contact: "Dr. Ahmed Al-Mansouri",
    phone: "+237 695 006 279",
    email: "direction@grpescolbilreforme.cm",
    description: "Questions générales et orientation stratégique",
  },
  {
    name: "Admissions & Inscriptions",
    contact: "Mme Fatima Bint Omar",
    phone: "+237 677 636 099",
    email: "admissions@grpescolbilreforme.cm",
    description: "Inscriptions, dossiers scolaires et orientation",
  },
  {
    name: "Vie Scolaire",
    contact: "M. Ibrahim Hassan",
    phone: "+237 670 882 433",
    email: "viescolaire@grpescolbilreforme.cm",
    description: "Suivi pédagogique et activités parascolaires",
  },
  {
    name: "Administration",
    contact: "Mme Aisha Moussa",
    phone: "+237 695 006 279",
    email: "admin@grpescolbilreforme.cm",
    description: "Questions administratives et financières",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="transition-all duration-300">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text font-amiri">اتصلوا بنا</h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Contactez-Nous</h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Nous sommes à votre écoute pour répondre à toutes vos questions concernant l'éducation de vos enfants et
                les services de notre complexe islamique.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
                    <CardContent className="pt-8 pb-6">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <info.icon className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold mb-4">{info.title}</h3>
                      <div className="space-y-2">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-muted-foreground text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Departments */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <ContactForm />

                {/* Departments */}
                <div className="space-y-6">
                  <div className="text-center lg:text-left">
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4 gradient-text font-amiri">أقسامنا</h2>
                    <h3 className="text-xl lg:text-2xl font-bold mb-4">Nos Départements</h3>
                    <p className="text-muted-foreground">
                      Contactez directement le département concerné pour une réponse plus rapide
                    </p>
                  </div>

                  {departments.map((dept, index) => (
                    <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <MessageCircle className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold mb-2">{dept.name}</h3>
                            <p className="text-sm text-green-600 font-medium mb-2">{dept.contact}</p>
                            <p className="text-sm text-muted-foreground mb-3">{dept.description}</p>
                            <div className="space-y-1 text-sm">
                              <p className="flex items-center space-x-2">
                                <Phone className="h-3 w-3" />
                                <span>{dept.phone}</span>
                              </p>
                              <p className="flex items-center space-x-2">
                                <Mail className="h-3 w-3" />
                                <span>{dept.email}</span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="py-16 bg-white">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text font-amiri">موقعنا</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Notre Localisation</h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Venez nous rendre visite dans nos locaux modernes au cœur de Kousseri
              </p>
            </div>

            <LocationMap />
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-16 bg-gray-50">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 gradient-text font-amiri">أسئلة شائعة</h2>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Questions Fréquentes</h3>
              <p className="text-lg text-muted-foreground mb-8">
                Consultez nos réponses aux questions les plus courantes
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg text-left">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-3">Comment inscrire mon enfant ?</h4>
                    <p className="text-muted-foreground text-sm">
                      Les inscriptions se font sur rendez-vous. Contactez notre service des admissions pour connaître
                      les modalités et documents requis.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg text-left">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-3">Quels sont les frais de scolarité ?</h4>
                    <p className="text-muted-foreground text-sm">
                      Les frais varient selon le niveau. Contactez l'administration pour obtenir le barème détaillé et
                      les modalités de paiement.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg text-left">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-3">Y a-t-il un transport scolaire ?</h4>
                    <p className="text-muted-foreground text-sm">
                      Oui, nous proposons un service de transport scolaire sécurisé couvrant plusieurs quartiers de
                      Kousseri et environs.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg text-left">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-3">Peut-on visiter l'établissement ?</h4>
                    <p className="text-muted-foreground text-sm">
                      Bien sûr ! Nous organisons des visites guidées sur rendez-vous et des journées portes ouvertes
                      régulières.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
