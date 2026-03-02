"use client"

import { useState } from "react"
import { User, Heart, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import UserProfile from "@/components/user-profile"
import FavoriteHospitals from "@/components/favorite-hospitals"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"profile" | "favorites">("profile")

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="w-5 h-5 text-primary" />
            <span className="text-foreground font-medium">Back Home</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-primary">My Profile</h1>
          </div>
          <div className="w-32" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 justify-center flex-wrap">
          <Button
            onClick={() => setActiveTab("profile")}
            variant={activeTab === "profile" ? "default" : "outline"}
            className="gap-2"
          >
            <User className="w-4 h-4" />
            Profile Settings
          </Button>
          <Button
            onClick={() => setActiveTab("favorites")}
            variant={activeTab === "favorites" ? "default" : "outline"}
            className="gap-2"
          >
            <Heart className="w-4 h-4" />
            Favorite Hospitals
          </Button>
        </div>

        {/* Content */}
        {activeTab === "profile" && <UserProfile />}
        {activeTab === "favorites" && <FavoriteHospitals />}
      </main>
    </div>
  )
}
