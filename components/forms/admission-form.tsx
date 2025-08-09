"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { UserPlus, Loader2, Upload, FileText } from "lucide-react"

interface AdmissionFormData {
  // Student Information
  studentFirstName: string
  studentLastName: string
  studentDateOfBirth: string
  studentGender: string
  studentNationality: string
  studentPlaceOfBirth: string

  // Parent Information
  parentFirstName: string
  parentLastName: string
  parentEmail: string
  parentPhone: string
  parentAddress: string
  parentProfession: string

  // Academic Information
  desiredLevel: string
  previousSchool: string
  previousGrade: string
  hasSpecialNeeds: boolean
  specialNeedsDescription: string

  // Additional Information
  motivation: string
  extracurricularInterests: string[]
  transportNeeded: boolean
  lunchServiceNeeded: boolean

  // Documents
  documents: {
    birthCertificate: File | null
    previousSchoolReport: File | null
    medicalCertificate: File | null
    photos: File | null
  }

  // Agreements
  termsAccepted: boolean
  dataProcessingAccepted: boolean
}

const levels = [
  { value: "petite-section", label: "Petite Section (3-4 ans)" },
  { value: "moyenne-section", label: "Moyenne Section (4-5 ans)" },
  { value: "grande-section", label: "Grande Section (5-6 ans)" },
  { value: "cp", label: "CP (6-7 ans)" },
  { value: "ce1", label: "CE1 (7-8 ans)" },
  { value: "ce2", label: "CE2 (8-9 ans)" },
  { value: "cm1", label: "CM1 (9-10 ans)" },
  { value: "cm2", label: "CM2 (10-11 ans)" },
  { value: "6eme", label: "6ème (11-12 ans)" },
  { value: "5eme", label: "5ème (12-13 ans)" },
  { value: "4eme", label: "4ème (13-14 ans)" },
  { value: "3eme", label: "3ème (14-15 ans)" },
]

const extracurricularOptions = [
  "Sport",
  "Arts",
  "Musique",
  "Informatique",
  "Sciences",
  "Langues",
  "Théâtre",
  "Calligraphie arabe",
]

export function AdmissionForm() {
  const [formData, setFormData] = useState<AdmissionFormData>({
    studentFirstName: "",
    studentLastName: "",
    studentDateOfBirth: "",
    studentGender: "",
    studentNationality: "",
    studentPlaceOfBirth: "",
    parentFirstName: "",
    parentLastName: "",
    parentEmail: "",
    parentPhone: "",
    parentAddress: "",
    parentProfession: "",
    desiredLevel: "",
    previousSchool: "",
    previousGrade: "",
    hasSpecialNeeds: false,
    specialNeedsDescription: "",
    motivation: "",
    extracurricularInterests: [],
    transportNeeded: false,
    lunchServiceNeeded: false,
    documents: {
      birthCertificate: null,
      previousSchoolReport: null,
      medicalCertificate: null,
      photos: null,
    },
    termsAccepted: false,
    dataProcessingAccepted: false,
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const totalSteps = 5

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1: // Student Information
        if (!formData.studentFirstName.trim()) newErrors.studentFirstName = "Prénom requis"
        if (!formData.studentLastName.trim()) newErrors.studentLastName = "Nom requis"
        if (!formData.studentDateOfBirth) newErrors.studentDateOfBirth = "Date de naissance requise"
        if (!formData.studentGender) newErrors.studentGender = "Genre requis"
        if (!formData.studentNationality.trim()) newErrors.studentNationality = "Nationalité requise"
        break

      case 2: // Parent Information
        if (!formData.parentFirstName.trim()) newErrors.parentFirstName = "Prénom du parent requis"
        if (!formData.parentLastName.trim()) newErrors.parentLastName = "Nom du parent requis"
        if (!formData.parentEmail.trim()) {
          newErrors.parentEmail = "Email requis"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.parentEmail)) {
          newErrors.parentEmail = "Format d'email invalide"
        }
        if (!formData.parentPhone.trim()) newErrors.parentPhone = "Téléphone requis"
        if (!formData.parentAddress.trim()) newErrors.parentAddress = "Adresse requise"
        break

      case 3: // Academic Information
        if (!formData.desiredLevel) newErrors.desiredLevel = "Niveau souhaité requis"
        break

      case 4: // Additional Information
        if (!formData.motivation.trim()) newErrors.motivation = "Motivation requise"
        break

      case 5: // Final Step
        if (!formData.termsAccepted) newErrors.termsAccepted = "Acceptation des conditions requise"
        if (!formData.dataProcessingAccepted)
          newErrors.dataProcessingAccepted = "Acceptation du traitement des données requise"
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
    }
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 3000))

      toast({
        title: "Demande d'admission envoyée !",
        description: "Nous examinerons votre dossier et vous contacterons sous 48h.",
      })

      // Reset form
      setFormData({
        studentFirstName: "",
        studentLastName: "",
        studentDateOfBirth: "",
        studentGender: "",
        studentNationality: "",
        studentPlaceOfBirth: "",
        parentFirstName: "",
        parentLastName: "",
        parentEmail: "",
        parentPhone: "",
        parentAddress: "",
        parentProfession: "",
        desiredLevel: "",
        previousSchool: "",
        previousGrade: "",
        hasSpecialNeeds: false,
        specialNeedsDescription: "",
        motivation: "",
        extracurricularInterests: [],
        transportNeeded: false,
        lunchServiceNeeded: false,
        documents: {
          birthCertificate: null,
          previousSchoolReport: null,
          medicalCertificate: null,
          photos: null,
        },
        termsAccepted: false,
        dataProcessingAccepted: false,
      })
      setCurrentStep(1)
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

  const handleInputChange = (field: keyof AdmissionFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleExtracurricularChange = (activity: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      extracurricularInterests: checked
        ? [...prev.extracurricularInterests, activity]
        : prev.extracurricularInterests.filter((item) => item !== activity),
    }))
  }

  const handleFileChange = (field: keyof AdmissionFormData["documents"], file: File | null) => {
    setFormData((prev) => ({
      ...prev,
      documents: { ...prev.documents, [field]: file },
    }))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Informations de l'Élève</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentFirstName">
                  Prénom <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="studentFirstName"
                  value={formData.studentFirstName}
                  onChange={(e) => handleInputChange("studentFirstName", e.target.value)}
                  className={errors.studentFirstName ? "border-red-500" : ""}
                />
                {errors.studentFirstName && <p className="text-sm text-red-500">{errors.studentFirstName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentLastName">
                  Nom <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="studentLastName"
                  value={formData.studentLastName}
                  onChange={(e) => handleInputChange("studentLastName", e.target.value)}
                  className={errors.studentLastName ? "border-red-500" : ""}
                />
                {errors.studentLastName && <p className="text-sm text-red-500">{errors.studentLastName}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentDateOfBirth">
                  Date de Naissance <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="studentDateOfBirth"
                  type="date"
                  value={formData.studentDateOfBirth}
                  onChange={(e) => handleInputChange("studentDateOfBirth", e.target.value)}
                  className={errors.studentDateOfBirth ? "border-red-500" : ""}
                />
                {errors.studentDateOfBirth && <p className="text-sm text-red-500">{errors.studentDateOfBirth}</p>}
              </div>

              <div className="space-y-2">
                <Label>
                  Genre <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  value={formData.studentGender}
                  onValueChange={(value) => handleInputChange("studentGender", value)}
                  className="flex space-x-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Garçon</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Fille</Label>
                  </div>
                </RadioGroup>
                {errors.studentGender && <p className="text-sm text-red-500">{errors.studentGender}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentNationality">
                  Nationalité <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="studentNationality"
                  value={formData.studentNationality}
                  onChange={(e) => handleInputChange("studentNationality", e.target.value)}
                  className={errors.studentNationality ? "border-red-500" : ""}
                />
                {errors.studentNationality && <p className="text-sm text-red-500">{errors.studentNationality}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="studentPlaceOfBirth">Lieu de Naissance</Label>
                <Input
                  id="studentPlaceOfBirth"
                  value={formData.studentPlaceOfBirth}
                  onChange={(e) => handleInputChange("studentPlaceOfBirth", e.target.value)}
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Informations du Parent/Tuteur</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="parentFirstName">
                  Prénom <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="parentFirstName"
                  value={formData.parentFirstName}
                  onChange={(e) => handleInputChange("parentFirstName", e.target.value)}
                  className={errors.parentFirstName ? "border-red-500" : ""}
                />
                {errors.parentFirstName && <p className="text-sm text-red-500">{errors.parentFirstName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentLastName">
                  Nom <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="parentLastName"
                  value={formData.parentLastName}
                  onChange={(e) => handleInputChange("parentLastName", e.target.value)}
                  className={errors.parentLastName ? "border-red-500" : ""}
                />
                {errors.parentLastName && <p className="text-sm text-red-500">{errors.parentLastName}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="parentEmail">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="parentEmail"
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => handleInputChange("parentEmail", e.target.value)}
                  className={errors.parentEmail ? "border-red-500" : ""}
                />
                {errors.parentEmail && <p className="text-sm text-red-500">{errors.parentEmail}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="parentPhone">
                  Téléphone <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="parentPhone"
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) => handleInputChange("parentPhone", e.target.value)}
                  className={errors.parentPhone ? "border-red-500" : ""}
                />
                {errors.parentPhone && <p className="text-sm text-red-500">{errors.parentPhone}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentAddress">
                Adresse <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="parentAddress"
                value={formData.parentAddress}
                onChange={(e) => handleInputChange("parentAddress", e.target.value)}
                className={errors.parentAddress ? "border-red-500" : ""}
                rows={3}
              />
              {errors.parentAddress && <p className="text-sm text-red-500">{errors.parentAddress}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentProfession">Profession</Label>
              <Input
                id="parentProfession"
                value={formData.parentProfession}
                onChange={(e) => handleInputChange("parentProfession", e.target.value)}
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Informations Académiques</h3>

            <div className="space-y-2">
              <Label htmlFor="desiredLevel">
                Niveau Souhaité <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.desiredLevel} onValueChange={(value) => handleInputChange("desiredLevel", value)}>
                <SelectTrigger className={errors.desiredLevel ? "border-red-500" : ""}>
                  <SelectValue placeholder="Sélectionnez un niveau" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.desiredLevel && <p className="text-sm text-red-500">{errors.desiredLevel}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="previousSchool">École Précédente</Label>
                <Input
                  id="previousSchool"
                  value={formData.previousSchool}
                  onChange={(e) => handleInputChange("previousSchool", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousGrade">Dernière Classe</Label>
                <Input
                  id="previousGrade"
                  value={formData.previousGrade}
                  onChange={(e) => handleInputChange("previousGrade", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasSpecialNeeds"
                  checked={formData.hasSpecialNeeds}
                  onCheckedChange={(checked) => handleInputChange("hasSpecialNeeds", checked)}
                />
                <Label htmlFor="hasSpecialNeeds">L'élève a-t-il des besoins spéciaux ?</Label>
              </div>

              {formData.hasSpecialNeeds && (
                <div className="space-y-2">
                  <Label htmlFor="specialNeedsDescription">Description des besoins spéciaux</Label>
                  <Textarea
                    id="specialNeedsDescription"
                    value={formData.specialNeedsDescription}
                    onChange={(e) => handleInputChange("specialNeedsDescription", e.target.value)}
                    rows={3}
                  />
                </div>
              )}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Informations Complémentaires</h3>

            <div className="space-y-2">
              <Label htmlFor="motivation">
                Motivation pour rejoindre notre établissement <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="motivation"
                value={formData.motivation}
                onChange={(e) => handleInputChange("motivation", e.target.value)}
                className={errors.motivation ? "border-red-500" : ""}
                rows={4}
                placeholder="Expliquez pourquoi vous souhaitez inscrire votre enfant dans notre complexe islamique..."
              />
              {errors.motivation && <p className="text-sm text-red-500">{errors.motivation}</p>}
            </div>

            <div className="space-y-4">
              <Label>Activités extrascolaires d'intérêt</Label>
              <div className="grid grid-cols-2 gap-3">
                {extracurricularOptions.map((activity) => (
                  <div key={activity} className="flex items-center space-x-2">
                    <Checkbox
                      id={activity}
                      checked={formData.extracurricularInterests.includes(activity)}
                      onCheckedChange={(checked) => handleExtracurricularChange(activity, checked as boolean)}
                    />
                    <Label htmlFor={activity}>{activity}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="transportNeeded"
                  checked={formData.transportNeeded}
                  onCheckedChange={(checked) => handleInputChange("transportNeeded", checked)}
                />
                <Label htmlFor="transportNeeded">Transport scolaire souhaité</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="lunchServiceNeeded"
                  checked={formData.lunchServiceNeeded}
                  onCheckedChange={(checked) => handleInputChange("lunchServiceNeeded", checked)}
                />
                <Label htmlFor="lunchServiceNeeded">Service de restauration souhaité</Label>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Documents et Finalisation</h3>

            <div className="space-y-4">
              <h4 className="font-medium">Documents requis</h4>

              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="birthCertificate">Acte de naissance</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      id="birthCertificate"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange("birthCertificate", e.target.files?.[0] || null)}
                    />
                    <Upload className="h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="previousSchoolReport">Bulletin scolaire précédent</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      id="previousSchoolReport"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange("previousSchoolReport", e.target.files?.[0] || null)}
                    />
                    <Upload className="h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medicalCertificate">Certificat médical</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      id="medicalCertificate"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange("medicalCertificate", e.target.files?.[0] || null)}
                    />
                    <Upload className="h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="photos">Photos d'identité (2)</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      id="photos"
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      multiple
                      onChange={(e) => handleFileChange("photos", e.target.files?.[0] || null)}
                    />
                    <Upload className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="termsAccepted"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) => handleInputChange("termsAccepted", checked)}
                  className={errors.termsAccepted ? "border-red-500" : ""}
                />
                <Label htmlFor="termsAccepted" className="text-sm">
                  J'accepte les{" "}
                  <Button variant="link" className="p-0 h-auto text-green-600">
                    conditions générales
                  </Button>{" "}
                  et le règlement intérieur de l'établissement <span className="text-red-500">*</span>
                </Label>
              </div>
              {errors.termsAccepted && <p className="text-sm text-red-500">{errors.termsAccepted}</p>}

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="dataProcessingAccepted"
                  checked={formData.dataProcessingAccepted}
                  onCheckedChange={(checked) => handleInputChange("dataProcessingAccepted", checked)}
                  className={errors.dataProcessingAccepted ? "border-red-500" : ""}
                />
                <Label htmlFor="dataProcessingAccepted" className="text-sm">
                  J'autorise le traitement de mes données personnelles conformément à la{" "}
                  <Button variant="link" className="p-0 h-auto text-green-600">
                    politique de confidentialité
                  </Button>{" "}
                  <span className="text-red-500">*</span>
                </Label>
              </div>
              {errors.dataProcessingAccepted && <p className="text-sm text-red-500">{errors.dataProcessingAccepted}</p>}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-3 text-2xl">
          <UserPlus className="h-6 w-6 text-green-600" />
          <span>Demande d'Admission</span>
        </CardTitle>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Étape {currentStep} sur {totalSteps}
        </p>
      </CardHeader>

      <CardContent className="p-8">
        {renderStep()}

        <div className="flex justify-between mt-8">
          <Button type="button" variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
            Précédent
          </Button>

          {currentStep < totalSteps ? (
            <Button type="button" onClick={handleNext} className="bg-green-600 hover:bg-green-700">
              Suivant
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Envoi en cours...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4 mr-2" />
                  Soumettre la Demande
                </>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
