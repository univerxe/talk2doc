"use client"

import type React from "react"

import { useState } from "react"
import { Upload, Plus, X, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { languages, specialties } from "@/lib/data"

interface TranslatorDocument {
  id: string
  name: string
  language: string
  type: "certification" | "license"
}

export default function HospitalRegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    website: "",
    description: "",
    selectedLanguages: [] as string[],
    selectedSpecialties: [] as string[],
  })

  const [documents, setDocuments] = useState<TranslatorDocument[]>([])
  const [newDoc, setNewDoc] = useState({ language: "", type: "certification" as const })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const toggleLanguage = (lang: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedLanguages: prev.selectedLanguages.includes(lang)
        ? prev.selectedLanguages.filter((l) => l !== lang)
        : [...prev.selectedLanguages, lang],
    }))
  }

  const toggleSpecialty = (spec: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedSpecialties: prev.selectedSpecialties.includes(spec)
        ? prev.selectedSpecialties.filter((s) => s !== spec)
        : [...prev.selectedSpecialties, spec],
    }))
  }

  const addDocument = () => {
    if (newDoc.language) {
      const doc: TranslatorDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name: `${newDoc.language} ${newDoc.type}`,
        language: newDoc.language,
        type: newDoc.type,
      }
      setDocuments((prev) => [...prev, doc])
      setNewDoc({ language: "", type: "certification" })
    }
  }

  const removeDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(false)
      alert("Hospital registration submitted successfully!")
      setFormData({
        name: "",
        address: "",
        phone: "",
        email: "",
        website: "",
        description: "",
        selectedLanguages: [],
        selectedSpecialties: [],
      })
      setDocuments([])
    }, 2000)
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Introduction */}
      <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <h2 className="text-2xl font-bold text-foreground mb-2">Register Your Hospital</h2>
        <p className="text-muted-foreground mb-4">
          Help foreign patients find your hospital by registering your information and available translation services.
        </p>
        <div className="flex items-start gap-2 text-sm text-primary bg-primary/10 p-3 rounded-lg">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p>All fields marked with * are required. Please ensure all information is accurate.</p>
        </div>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
              1
            </span>
            Basic Information
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Hospital Name *</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter hospital name"
                required
                className="h-11"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Address *</label>
              <Input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter full address"
                required
                className="h-11"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Phone *</label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
                  required
                  className="h-11"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email *</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  required
                  className="h-11"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Website</label>
              <Input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="https://example.com"
                className="h-11"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your hospital's services and approach to international patients"
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground min-h-24 resize-none"
              />
            </div>
          </div>
        </Card>

        {/* Languages */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
              2
            </span>
            Supported Languages *
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {languages.map((lang) => (
              <label
                key={lang}
                className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-primary/5 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={formData.selectedLanguages.includes(lang)}
                  onChange={() => toggleLanguage(lang)}
                  className="w-4 h-4 rounded border-border"
                />
                <span className="text-sm font-medium text-foreground">{lang}</span>
              </label>
            ))}
          </div>
        </Card>

        {/* Specialties */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
              3
            </span>
            Medical Specialties *
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {specialties.map((spec) => (
              <label
                key={spec}
                className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-primary/5 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={formData.selectedSpecialties.includes(spec)}
                  onChange={() => toggleSpecialty(spec)}
                  className="w-4 h-4 rounded border-border"
                />
                <span className="text-sm font-medium text-foreground">{spec}</span>
              </label>
            ))}
          </div>
        </Card>

        {/* Translator Certifications */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
              4
            </span>
            Translator Certifications
          </h3>

          <div className="space-y-4">
            {/* Add New Document */}
            <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-lg space-y-3">
              <p className="text-sm font-medium text-foreground">Add Translator Document</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <select
                  value={newDoc.language}
                  onChange={(e) => setNewDoc((prev) => ({ ...prev, language: e.target.value }))}
                  className="px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                >
                  <option value="">Select Language</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>

                <select
                  value={newDoc.type}
                  onChange={(e) =>
                    setNewDoc((prev) => ({ ...prev, type: e.target.value as "certification" | "license" }))
                  }
                  className="px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                >
                  <option value="certification">Certification</option>
                  <option value="license">License</option>
                </select>

                <Button type="button" onClick={addDocument} variant="outline" className="gap-2 bg-transparent">
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>
            </div>

            {/* Document List */}
            {documents.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Uploaded Documents:</p>
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Upload className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{doc.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{doc.type}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDocument(doc.id)}
                      className="p-1 hover:bg-red-100 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Agreement */}
        <Card className="p-6 border-2 border-accent/20">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" required className="w-5 h-5 rounded border-border mt-1" />
            <div>
              <p className="text-sm font-medium text-foreground">
                I confirm that all information provided is accurate and complete
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Your hospital information will be visible to foreign patients seeking healthcare services.
              </p>
            </div>
          </label>
        </Card>

        {/* Submit Button */}
        <div className="flex gap-3">
          <Button type="submit" size="lg" className="flex-1 h-12" disabled={submitted}>
            {submitted ? "Submitting..." : "Submit Registration"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 h-12 bg-transparent"
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
