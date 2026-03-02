"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, MapPin, Star, Phone, Trash2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { hospitals } from "@/lib/data"

export default function FavoriteHospitals() {
  const [favorites, setFavorites] = useState<string[]>(["1", "4"]) // Pre-populate with some favorites
  const [filter, setFilter] = useState<"all" | "visited" | "planned">("all")

  const favoriteHospitals = hospitals.filter((h) => favorites.includes(h.id))

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((fav) => fav !== id))
  }

  return (
    <div className="w-full">
      {favoriteHospitals.length === 0 ? (
        // Empty State
        <div className="text-center py-16">
          <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2">No Favorites Yet</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Start adding hospitals to your favorites to keep track of your preferred healthcare providers.
          </p>
          <Button asChild>
            <a href="/">Browse Hospitals</a>
          </Button>
        </div>
      ) : (
        <>
          {/* Filter Tabs */}
          <div className="flex gap-2 mb-8 flex-wrap">
            <Button onClick={() => setFilter("all")} variant={filter === "all" ? "default" : "outline"} size="sm">
              All ({favoriteHospitals.length})
            </Button>
            <Button
              onClick={() => setFilter("visited")}
              variant={filter === "visited" ? "default" : "outline"}
              size="sm"
            >
              Visited (2)
            </Button>
            <Button
              onClick={() => setFilter("planned")}
              variant={filter === "planned" ? "default" : "outline"}
              size="sm"
            >
              Planned (1)
            </Button>
          </div>

          {/* Favorites Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favoriteHospitals.map((hospital, index) => (
              <Card key={hospital.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                {/* Image */}
                <Link href={`/hospitals/${hospital.id}`} className="group block">
                  <div className="relative h-40 bg-gradient-to-br from-primary/10 to-accent/10">
                    <img
                      src={hospital.image || "/placeholder.svg"}
                      alt={hospital.name}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur rounded-full flex items-center gap-1">
                      <Heart className="w-4 h-4 fill-destructive text-destructive" />
                      <span className="text-xs font-semibold text-foreground">Favorite</span>
                    </div>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-4">
                  <Link href={`/hospitals/${hospital.id}`} className="text-lg font-semibold text-foreground hover:text-primary">
                    {hospital.name}
                  </Link>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(hospital.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-foreground">{hospital.rating}</span>
                  </div>

                  {/* Address */}
                  <div className="flex gap-2 mb-3 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="block">{hospital.address || "Address unavailable"}</span>
                      <div className="flex flex-wrap gap-2 text-xs">
                        {hospital.region && <span className="px-2 py-1 bg-muted rounded-full">{hospital.region}</span>}
                        <span className="px-2 py-1 bg-muted rounded-full">
                          {hospital.distance !== null ? `${hospital.distance.toFixed(1)} km away` : "Distance unavailable"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Last Visit */}
                  <div className="flex items-center gap-2 mb-4 p-2 bg-secondary/10 rounded-lg text-sm">
                    <Clock className="w-4 h-4 text-secondary" />
                    <span className="text-secondary">Last visited: 2 weeks ago</span>
                  </div>

                  {/* Languages */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Languages</p>
                    <div className="flex flex-wrap gap-2">
                      {hospital.languages.slice(0, 3).map((lang) => (
                        <span
                          key={lang}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                        >
                          {lang}
                        </span>
                      ))}
                      {hospital.languages.length > 3 && (
                        <span className="px-2 py-1 text-xs text-muted-foreground">
                          +{hospital.languages.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                      <Phone className="w-4 h-4" />
                      <span className="hidden sm:inline">Call</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeFavorite(hospital.id)}
                      className="gap-1 text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Remove</span>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
