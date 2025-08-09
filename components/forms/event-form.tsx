"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { Calendar, Loader2, Plus, MapPin, Users, Clock } from "lucide-react"

interface EventFormData {
  title: string
  description: string
  category: string
  date: string
  startTime: string
  endTime: string
  location: string
  maxParticipants: string
  isPublic: boolean
  requiresRegistration: boolean
  targetAudience: string[]
  organizer: string
  contactEmail: string
  contactPhone: string
  image: File | null
}

const categories = [
  { value: "academic", label: "Académique" },
  { value: "cultural", label: "Culturel" },
  { value: "sports", label: "Sportif" },
  { value: "religious", label: "Religieux" },
  { value: "social", label: "Social" },
  { value: "parent-meeting", label: "Réunion Parents" },
  { value: "exam", label: "Examen" },
  { value: "celebration", label: "Célébration" },
]

const audienceOptions = ["Maternelle", "Primaire", "Secondaire", "Parents", "Enseignants", "Personnel", "Communauté"]

export function EventForm({ onSuccess }: { onSuccess?: () => void }) {
  const [formData, setFormData] = useState<EventFormData>({
    title: "",
    description: "",
    category: "",
    date: "",
    startTime: "",
    endTime: "",
    location: "",
    maxParticipants: "",
    isPublic: true,
    requiresRegistration: false,
    targetAudience: [],
    organizer: "",
    contactEmail: "",
    contactPhone: "",
    image: null,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) newErrors.title = "Le titre est requis"
    if (!formData.description.trim()) newErrors.description = "La description est requise"
    if (!formData.category) newErrors.category = "La catégorie est requise"
    if (!formData.date) newErrors.date = "La date est requise"
    if (!formData.startTime) newErrors.startTime = "L'heure de début est requise"
    if (!formData.endTime) newErrors.endTime = "L'heure de fin est requise"
    if (!formData.location.trim()) newErrors.location = "Le lieu est requis"
    if (!formData.organizer.trim()) newErrors.organizer = "L'organisateur est requis"

    if (formData.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = "Format d'email invalide"
    }

    if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
      newErrors.endTime = "L'heure de fin doit être après l'heure de début"
    }

    if (formData.maxParticipants && Number.parseInt(formData.maxParticipants) <= 0) {
      newErrors.maxParticipants = "Le nombre de participants doit être positif"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez corriger les erreurs dans le formulaire",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log("Event created:", formData)

      toast({
        title: "Événement créé !",
        description: "L'événement a été ajouté avec succès au calendrier.",
      })

      // Reset form
      setFormData({
        title: "",
        description: "",
        category: "",
        date: "",
        startTime: "",
        endTime: "",
        location: "",
        maxParticipants: "",
        isPublic: true,
        requiresRegistration: false,
        targetAudience: [],
        organizer: "",
        contactEmail: "",
        contactPhone: "",
        image: null,
      })

      onSuccess?.()
    } catch (error) {
      toast({
        title: "Erreur de création",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof EventFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleAudienceChange = (audience: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      targetAudience: checked
        ? [...prev.targetAudience, audience]
        : prev.targetAudience.filter((item) => item !== audience),
    }))
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3 text-2xl">
          <Calendar className="h-6 w-6 text-green-600" />
          <span>Créer un Événement</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informations Générales</h3>

            <div className="space-y-2">
              <Label htmlFor="title">
                Titre de l'événement <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className={errors.title ? "border-red-500" : ""}
                placeholder="Ex: Concours de récitation du Coran"
              />
              {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">
                Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className={errors.description ? "border-red-500" : ""}
                placeholder="Décrivez l'événement en détail..."
                rows={4}
              />
              {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">
                  Catégorie <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                  <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                    <SelectValue placeholder="Sélectionnez une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="organizer">
                  Organisateur <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="organizer"
                  value={formData.organizer}
                  onChange={(e) => handleInputChange("organizer", e.target.value)}
                  className={errors.organizer ? "border-red-500" : ""}
                  placeholder="Nom de l'organisateur"
                />
                {errors.organizer && <p className="text-sm text-red-500">{errors.organizer}</p>}
              </div>
            </div>
          </div>

          {/* Date and Time */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-600" />
              <span>Date et Horaires</span>
            </h3>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">
                  Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  className={errors.date ? "border-red-500" : ""}
                />
                {errors.date && <p className="text-sm text-red-500">{errors.date}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="startTime">
                  Heure de début <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => handleInputChange("startTime", e.target.value)}
                  className={errors.startTime ? "border-red-500" : ""}
                />
                {errors.startTime && <p className="text-sm text-red-500">{errors.startTime}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">
                  Heure de fin <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => handleInputChange("endTime", e.target.value)}
                  className={errors.endTime ? "border-red-500" : ""}
                />
                {errors.endTime && <p className="text-sm text-red-500">{errors.endTime}</p>}
              </div>
            </div>
          </div>

          {/* Location and Capacity */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-green-600" />
              <span>Lieu et Capacité</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">
                  Lieu <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  className={errors.location ? "border-red-500" : ""}
                  placeholder="Ex: Salle de conférence, Cour de récréation"
                />
                {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxParticipants">Nombre maximum de participants</Label>
                <Input
                  id="maxParticipants"
                  type="number"
                  value={formData.maxParticipants}
                  onChange={(e) => handleInputChange("maxParticipants", e.target.value)}
                  className={errors.maxParticipants ? "border-red-500" : ""}
                  placeholder="Laissez vide si illimité"
                />
                {errors.maxParticipants && <p className="text-sm text-red-500">{errors.maxParticipants}</p>}
              </div>
            </div>
          </div>

          {/* Target Audience */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Users className="h-5 w-5 text-green-600" />
              <span>Public Cible</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {audienceOptions.map((audience) => (
                <div key={audience} className="flex items-center space-x-2">
                  <Checkbox
                    id={audience}
                    checked={formData.targetAudience.includes(audience)}
                    onCheckedChange={(checked) => handleAudienceChange(audience, checked as boolean)}
                  />
                  <Label htmlFor={audience}>{audience}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Email de contact</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                  className={errors.contactEmail ? "border-red-500" : ""}
                  placeholder="contact@exemple.com"
                />
                {errors.contactEmail && <p className="text-sm text-red-500">{errors.contactEmail}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone">Téléphone de contact</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                  placeholder="+237 XXX XXX XXX"
                />
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Options</h3>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isPublic"
                  checked={formData.isPublic}
                  onCheckedChange={(checked) => handleInputChange("isPublic", checked)}
                />
                <Label htmlFor="isPublic">Événement public (visible par tous)</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="requiresRegistration"
                  checked={formData.requiresRegistration}
                  onCheckedChange={(checked) => handleInputChange("requiresRegistration", checked)}
                />
                <Label htmlFor="requiresRegistration">Inscription requise</Label>
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Image de l'événement</h3>

            <div className="space-y-2">
              <Label htmlFor="image">Image (optionnel)</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => handleInputChange("image", e.target.files?.[0] || null)}
              />
              <p className="text-sm text-gray-500">Formats acceptés: JPG, PNG, GIF. Taille maximale: 5MB</p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  title: "",
                  description: "",
                  category: "",
                  date: "",
                  startTime: "",
                  endTime: "",
                  location: "",
                  maxParticipants: "",
                  isPublic: true,
                  requiresRegistration: false,
                  targetAudience: [],
                  organizer: "",
                  contactEmail: "",
                  contactPhone: "",
                  image: null,
                })
                setErrors({})
              }}
            >
              Annuler
            </Button>

            <Button type="submit" disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Création...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Créer l'Événement
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
