import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArrowLeft, CheckCircle2, Globe, Languages, MapPin, Phone, Star } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { hospitals } from "@/lib/data"

type RouteParams = { id: string }

interface HospitalDetailPageProps {
  params: RouteParams | Promise<RouteParams>
}

const findHospital = (id: string) => hospitals.find((hospital) => hospital.id === id)

const resolveHospitalFromParams = async (params: HospitalDetailPageProps["params"]) => {
  const resolved = await Promise.resolve(params)
  const hospital = findHospital(resolved.id)
  return { id: resolved.id, hospital }
}

const getSimilarHospitals = (currentId: string) => {
  const current = findHospital(currentId)
  if (!current) return []

  const candidates = hospitals
    .filter((hospital) => hospital.id !== current.id)
    .map((hospital) => {
      const sharedLanguages = hospital.languages.filter((lang) => current.languages.includes(lang)).length
      const sharedSpecialties = hospital.specialties.filter((spec) => current.specialties.includes(spec)).length
      const sameRegion = hospital.region === current.region

      const matchScore = sharedLanguages * 2 + sharedSpecialties + (sameRegion ? 3 : 0)

      return { hospital, matchScore }
    })
    .filter(({ matchScore }) => matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore || (b.hospital.rating ?? 0) - (a.hospital.rating ?? 0))
    .slice(0, 3)
    .map(({ hospital }) => hospital)

  return candidates.length > 0 ? candidates : hospitals.filter((hospital) => hospital.id !== current.id).slice(0, 3)
}

const formatPhone = (phone: string) => (phone.startsWith("0") ? `+82-${phone.slice(1)}` : phone)

export async function generateMetadata({ params }: HospitalDetailPageProps): Promise<Metadata> {
  const { hospital } = await resolveHospitalFromParams(params)
  if (!hospital) {
    return {
      title: "Hospital Not Found",
    }
  }

  const title = `${hospital.name} | Talk2Doc Hospital Guide`
  const description =
    hospital.address ||
    `Multilingual healthcare services in ${hospital.region || "South Korea"} with specialties in ${hospital.specialties
      .slice(0, 3)
      .join(", ")}.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  }
}

export default async function HospitalDetailPage({ params }: HospitalDetailPageProps) {
  const { hospital, id } = await resolveHospitalFromParams(params)
  if (!hospital) {
    notFound()
  }

  const similarHospitals = getSimilarHospitals(id)
  const rating = hospital.rating ? hospital.rating.toFixed(1) : "N/A"
  const formattedPhone = hospital.phone ? formatPhone(hospital.phone) : null
  const distanceLabel = hospital.distance !== null ? `${hospital.distance.toFixed(1)} km away` : null

  const description =
    hospital.specialties.length > 0
      ? `Leading ${hospital.specialties.slice(0, 2).join(" & ")} provider serving ${
          hospital.targetCountries.length > 0 ? hospital.targetCountries.join(", ") : "international"
        } patients.`
      : `Multilingual healthcare services available for international patients.`

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-slate-50 to-background">
      <div className="container mx-auto px-4 py-10 md:py-16">
        <div className="mb-8 flex items-center justify-between">
          <Button asChild variant="ghost" size="sm" className="gap-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Badge variant={hospital.hasTranslator ? "default" : "secondary"} className="flex items-center gap-1 text-xs">
            <Languages className="h-3.5 w-3.5" />
            {hospital.hasTranslator ? "Translator available" : "Translator unavailable"}
          </Badge>
        </div>

        <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <Card className="p-6 md:p-8 shadow-lg">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{hospital.name}</h1>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {hospital.type || "Healthcare facility"} · {hospital.region || "Region unavailable"}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold text-primary">{rating}</span>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-muted-foreground">{description}</p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <Card className="border-dashed p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">Address</p>
                      <p className="text-sm text-muted-foreground">{hospital.address || "Address unavailable"}</p>
                      {distanceLabel && <p className="mt-1 text-xs text-muted-foreground">{distanceLabel}</p>}
                    </div>
                  </div>
                </Card>

                <Card className="border-dashed p-4">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">Contact</p>
                      <p className="text-sm text-muted-foreground">{formattedPhone || hospital.phone || "N/A"}</p>
                    </div>
                  </div>
                </Card>

                <Card className="border-dashed p-4 md:col-span-2">
                  <div className="flex flex-wrap items-start gap-6">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">Languages Supported</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {hospital.languages.length > 0 ? (
                          hospital.languages.map((lang) => (
                            <Badge key={lang} variant="outline">
                              {lang}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-sm text-muted-foreground">Not specified</span>
                        )}
                      </div>
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">Specialties</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {hospital.specialties.map((spec) => (
                          <Badge key={spec} className="bg-secondary/20 text-secondary-foreground" variant="secondary">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground">International Patient Support</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {hospital.hasTranslator
                  ? `Dedicated translators are available to support patients speaking ${hospital.languages
                      .slice(0, 5)
                      .join(", ") || "multiple languages"}.`
                  : "This facility currently does not list on-site translators. Please call ahead to confirm language support."}
              </p>

              {hospital.targetCountries.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Target Countries:</span>
                  {hospital.targetCountries.map((country) => (
                    <Badge key={country} variant="outline">
                      {country}
                    </Badge>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 md:p-8">
              <h3 className="text-lg font-semibold text-foreground">Visit Preparation</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  Bring passport or ID along with insurance information if applicable.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  Arrive 15 minutes early to complete international patient registration.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  Request translator support when booking if you need assistance.
                </li>
              </ul>
            </Card>

            <Card className="p-6 md:p-8">
              <h3 className="text-lg font-semibold text-foreground">Similar Hospitals</h3>
              <div className="mt-4 space-y-4">
                {similarHospitals.map((similar) => (
                  <Link
                    key={similar.id}
                    href={`/hospitals/${similar.id}`}
                    className="block rounded-lg border border-border p-4 transition hover:border-primary/40 hover:bg-primary/5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{similar.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {similar.region || "Region"} · {similar.specialties.slice(0, 2).join(", ")}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {similar.rating ? similar.rating.toFixed(1) : "N/A"}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

