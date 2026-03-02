"use client"

import type React from "react"

import { useState } from "react"
import { User, Mail, Globe, Save, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { languages } from "@/lib/data"

export default function UserProfile() {
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1-234-567-8900",
    language: "English",
    country: "United States",
    bio: "Living in Korea, seeking quality healthcare services.",
  })

  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setProfileData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    setIsEditing(false)
    alert("Profile updated successfully!")
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Profile Picture Section */}
      <Card className="p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-muted transition-colors border border-border">
              <Camera className="w-4 h-4 text-primary" />
            </button>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold text-foreground mb-2">{profileData.name}</h2>
            <p className="text-muted-foreground mb-4">Living in Korea since 2023</p>
            <p className="text-sm text-muted-foreground">
              Member since {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long" })}
            </p>
          </div>
        </div>
      </Card>

      {/* Profile Information */}
      <Card className="p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-foreground">Personal Information</h3>
          <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "destructive" : "outline"}>
            {isEditing ? "Cancel" : "Edit"}
          </Button>
        </div>

        <div className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Full Name
            </label>
            <Input
              type="text"
              name="name"
              value={profileData.name}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="h-11"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            <Input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="h-11"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
            <Input
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="h-11"
            />
          </div>

          {/* Language */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Preferred Language
            </label>
            <select
              name="language"
              value={profileData.language}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground disabled:opacity-50"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Country of Origin</label>
            <Input
              type="text"
              name="country"
              value={profileData.country}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="h-11"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Bio</label>
            <textarea
              name="bio"
              value={profileData.bio}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground min-h-24 resize-none disabled:opacity-50"
            />
          </div>
        </div>

        {/* Save Button */}
        {isEditing && (
          <div className="mt-8 flex gap-3">
            <Button onClick={handleSave} size="lg" className="flex-1 gap-2 h-12" disabled={isSaving}>
              <Save className="w-4 h-4" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        )}
      </Card>

      {/* Preferences */}
      <Card className="p-8">
        <h3 className="text-2xl font-bold text-foreground mb-6">Notification Preferences</h3>

        <div className="space-y-4">
          <label className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-primary/5 cursor-pointer transition-colors">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border" />
            <div>
              <p className="font-medium text-foreground">Hospital Recommendations</p>
              <p className="text-sm text-muted-foreground">
                Get notifications about new hospitals matching your criteria
              </p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-primary/5 cursor-pointer transition-colors">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border" />
            <div>
              <p className="font-medium text-foreground">Translator Availability</p>
              <p className="text-sm text-muted-foreground">
                Be notified when your preferred translators become available
              </p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border border-border rounded-lg hover:bg-primary/5 cursor-pointer transition-colors">
            <input type="checkbox" className="w-4 h-4 rounded border-border" />
            <div>
              <p className="font-medium text-foreground">Weekly Digest</p>
              <p className="text-sm text-muted-foreground">Receive a weekly summary of healthcare tips and updates</p>
            </div>
          </label>
        </div>
      </Card>
    </div>
  )
}
