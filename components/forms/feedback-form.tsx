"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { MessageSquare, Loader2, Star, Send } from "lucide-react"

interface FeedbackFormData {
  name: string
  email: string
  role: string
  category: string
  rating: string
  title: string
  message: string
  suggestions: string
  wouldRecommend: boolean
  allowPublicDisplay: boolean
  contactForFollowUp: boolean
}

const categories = [
  { value: "teaching", label: "Qualité de l'enseignement" },
  { value: "facilities", label: "Infrastructures" },
  { value: "administration", label: "Administration" },
  { value: "communication", label: "Communication" },
  { value: "activities", label: "Activités extrascolaires" },
  { value: "transport", label: "Transport scolaire" },
  { value: "meals", label: "Restauration" },
  { value: "general", label: "Général" },
]

const roles = [
  { value: "parent", label: "Parent" },
  { value: "student", label: "Élève" },
  { value: "teacher", label: "Enseignant" },
  { value: "staff", label: "Personnel" },
  { value: "visitor", label: "Visiteur" },
]

const ratings = [
  { value: "5", label: "Excellent", icon: "⭐⭐⭐⭐⭐" },
  { value: "4", label: "Très bien", icon: "⭐⭐⭐⭐" },
  { value: "3", label: "Bien", icon: "⭐⭐⭐" },
  { value: "2", label: "Moyen", icon: "⭐⭐" },
  { value: "1", label: "Insuffisant", icon: "⭐" },
]

export function FeedbackForm({ onSuccess }: { onSuccess?: () => void }) {
  const [formData, setFormData] = useState<FeedbackFormData>({
    name: "",
    email: "",
    role: "",
    category: "",
    rating: "",
    title: "",
    message: "",
    suggestions: "",
    wouldRecommend: false,
    allowPublicDisplay: false,
    contactForFollowUp: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "Le nom est requis"
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format d'email invalide"
    }
    if (!formData.role) newErrors.role = "Veuillez sélectionner votre rôle"
    if (!formData.category) newErrors.category = "Veuillez sélectionner une catégorie"
    if (!formData.rating) newErrors.rating = "Veuillez donner une note"
    if (!formData.title.trim()) newErrors.title = "Le titre est requis"
    if (!formData.message.trim()) newErrors.message = "Le message est requis"
    if (formData.message.trim().length < 20) {
      newErrors.message = "Le message doit contenir au moins 20 caractères"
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

      console.log("Feedback submitted:", formData)

      toast({
        title: "Merci pour votre retour !",
        description: "Votre avis a été envoyé avec succès. Nous l'examinerons attentivement.",
      })

      // Reset form
      setFormData({
        name: "",
        email: "",
        role: "",
        category: "",
        rating: "",
        title: "",
        message: "",
        suggestions: "",
        wouldRecommend: false,
        allowPublicDisplay: false,
        contactForFollowUp: false,
      })

      onSuccess?.()
    } catch (error) {
      toast({
        title: "Erreur d'envoi",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: keyof FeedbackFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3 text-2xl">
          <MessageSquare className="h-6 w-6 text-green-600" />
          <span>Votre Avis Nous Intéresse</span>
        </CardTitle>
        <p className="text-muted-foreground">
          Aidez-nous à améliorer notre établissement en partageant votre expérience
        </p>
      </CardHeader>

      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informations Personnelles</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Nom complet <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className={errors.name ? "border-red-500" : ""}
                  placeholder="Votre nom complet"
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={errors.email ? "border-red-500" : ""}
                  placeholder="votre@email.com"
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">
                Votre rôle <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                <SelectTrigger className={errors.role ? "border-red-500" : ""}>
                  <SelectValue placeholder="Sélectionnez votre rôle" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.role && <p className="text-sm text-red-500">{errors.role}</p>}
            </div>
          </div>

          {/* Feedback Category */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Catégorie de Retour</h3>

            <div className="space-y-2">
              <Label htmlFor="category">
                Sujet principal <span className="text-red-500">*</span>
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
          </div>

          {/* Rating */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center space-x-2">
              <Star className="h-5 w-5 text-green-600" />
              <span>Évaluation</span>
            </h3>

            <div className="space-y-2">
              <Label>
                Note globale <span className="text-red-500">*</span>
              </Label>
              <RadioGroup
                value={formData.rating}
                onValueChange={(value) => handleInputChange("rating", value)}
                className="space-y-2"
              >
                {ratings.map((rating) => (
                  <div key={rating.value} className="flex items-center space-x-3">
                    <RadioGroupItem value={rating.value} id={rating.value} />
                    <Label htmlFor={rating.value} className="flex items-center space-x-2 cursor-pointer">
                      <span>{rating.icon}</span>
                      <span>{rating.label}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.rating && <p className="text-sm text-red-500">{errors.rating}</p>}
            </div>
          </div>

          {/* Feedback Content */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Votre Retour</h3>

            <div className="space-y-2">
              <Label htmlFor="title">
                Titre de votre retour <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className={errors.title ? "border-red-500" : ""}
                placeholder="Résumez votre retour en quelques mots"
              />
              {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">
                Message détaillé <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className={errors.message ? "border-red-500" : ""}
                placeholder="Décrivez votre expérience en détail..."
                rows={6}
              />
              {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
              <p className="text-sm text-gray-500">{formData.message.length}/1000 caractères (minimum 20)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="suggestions">Suggestions d'amélioration</Label>
              <Textarea
                id="suggestions"
                value={formData.suggestions}
                onChange={(e) => handleInputChange("suggestions", e.target.value)}
                placeholder="Quelles améliorations suggérez-vous ?"
                rows={4}
              />
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Options</h3>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="wouldRecommend"
                  checked={formData.wouldRecommend}
                  onCheckedChange={(checked) => handleInputChange("wouldRecommend", checked)}
                />
                <Label htmlFor="wouldRecommend">Je recommanderais cet établissement à d'autres familles</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="allowPublicDisplay"
                  checked={formData.allowPublicDisplay}
                  onCheckedChange={(checked) => handleInputChange("allowPublicDisplay", checked)}
                />
                <Label htmlFor="allowPublicDisplay">
                  J'autorise la publication de ce témoignage (anonymisé) sur le site web
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="contactForFollowUp"
                  checked={formData.contactForFollowUp}
                  onCheckedChange={(checked) => handleInputChange("contactForFollowUp", checked)}
                />
                <Label htmlFor="contactForFollowUp">Je souhaite être contacté(e) pour un suivi de ce retour</Label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  name: "",
                  email: "",
                  role: "",
                  category: "",
                  rating: "",
                  title: "",
                  message: "",
                  suggestions: "",
                  wouldRecommend: false,
                  allowPublicDisplay: false,
                  contactForFollowUp: false,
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
                  Envoi...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Envoyer le Retour
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
