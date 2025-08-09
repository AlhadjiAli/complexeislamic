// location-map.tsx

"use client"

import {
  Clock,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

export function LocationMap() {
  const handleGetDirections = () => {
    // Open Google Maps with directions
    const address = "Kousseri, Extrême-Nord, Cameroun"
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
    window.open(url, "_blank")
  }

  const handleCall = () => {
    window.location.href = "tel:+237695006279"
  }

  return (
    <div className="space-y-6">
      {/* Map Container */}
      <Card className="overflow-hidden border-0 shadow-xl">
        <div className="relative h-96 bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
          {/* Placeholder for actual map */}
          <div className="text-center">
            <MapPin className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-green-800 mb-2">Groupe Scolaire Bilingue La Réforme</h3>
            <p className="text-green-700">Amchidire, 100m après le domicile du maire</p>
            <p className="text-green-600 text-sm">Kousseri, Extrême-Nord, Cameroun</p>
          </div>

          {/* Interactive overlay */}
          <div
            className="absolute inset-0 bg-black/10 hover:bg-black/5 transition-colors cursor-pointer"
            onClick={handleGetDirections}
            role="button"
            tabIndex={0}
            aria-label="Ouvrir la carte dans Google Maps"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleGetDirections()
              }
            }}
          />
        </div>
      </Card>

      {/* Location Info Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="p-6 text-center">
            <MapPin className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Adresse</h4>
            <p className="text-sm text-muted-foreground">
              Amchidire, 100m après le domicile du maire
              <br />
              Kousseri, Extrême-Nord
              <br />
              Cameroun
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Horaires</h4>
            <p className="text-sm text-muted-foreground">
              Lun - Ven: 7h00 - 17h00
              <br />
              Samedi: 7h00 - 12h00
              <br />
              Dimanche: Fermé
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
          <CardContent className="p-6 text-center">
            <Phone className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Contact</h4>
            <p className="text-sm text-muted-foreground mb-3">
              +237 695 006 279<br />
              +237 677 636 099
            </p>
            <Button size="sm" onClick={handleCall} className="bg-green-600 hover:bg-green-700">
              Appeler
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={handleGetDirections} size="lg" className="bg-green-600 hover:bg-green-700">
          <Navigation className="h-4 w-4 mr-2" />
          Obtenir l'itinéraire
        </Button>
        <Button variant="outline" size="lg" onClick={handleCall}>
          <Phone className="h-4 w-4 mr-2" />
          Nous appeler
        </Button>
      </div>
    </div>
  )
}
