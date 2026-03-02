import rawHospitals from "@/korean_hospitals_translator_ready.json"

export interface Hospital {
  id: string
  name: string
  address: string
  phone: string
  region: string
  type: string
  languages: string[]
  targetCountries: string[]
  specialties: string[]
  distance: number | null
  hasTranslator: boolean
  rating: number
  image: string
}

export interface Translator {
  id: string
  name: string
  languages: string[]
  type: "ai" | "human"
  rating: number
  available: boolean
  rate?: number
  specialization?: string
  image?: string
}

export interface User {
  id: string
  name: string
  email: string
  language: string
  favorites: string[]
}

type RawHospital = (typeof rawHospitals)[number]

const languageLabelMap: Record<string, string> = {
  미국: "English (US)",
  밈국: "English (US)",
  일본: "Japanese",
  중국: "Chinese (Mainland)",
  중곡: "Chinese (Mainland)",
  홍콩: "Chinese (Hong Kong)",
  "홍콩)": "Chinese (Hong Kong)",
  러시아: "Russian",
  "러시아(CIS연합)": "Russian (CIS)",
  몽골: "Mongolian",
  베트남: "Vietnamese",
  태국: "Thai",
  "기타(태국": "Other (Thailand)",
  "기타(태국)": "Other (Thailand)",
  싱가폴: "English (Singapore)",
  라오스: "Lao",
  말레이시아: "Malay",
  인도네시아: "Indonesian",
  남미: "South America",
  동남아시아: "Southeast Asia",
  "동남아시아 국가": "Southeast Asia",
  스페인: "Spanish",
  중동: "Arabic (Middle East)",
  기타: "Other",
  "기타(독일)": "Other (Germany)",
}

const typeSpecialtyMap: Record<string, string[]> = {
  상급종합병원: ["Advanced General Hospital", "General Medicine"],
  종합병원: ["General Hospital", "General Medicine"],
  병원: ["General Medicine"],
  의원: ["General Medicine"],
  치과병원: ["Dental Hospital", "Dentistry"],
  치과의원: ["Dental Clinic", "Dentistry"],
  한방병원: ["Oriental Medicine Hospital", "Oriental Medicine"],
  한의원: ["Oriental Medicine Clinic", "Oriental Medicine"],
  기타: ["Other"],
  "": [],
}

const specialtyPatterns: Array<{ pattern: RegExp; specialties: string[] }> = [
  { pattern: /성형|미용|뷰티/i, specialties: ["Plastic Surgery", "Cosmetic Surgery"] },
  { pattern: /피부/i, specialties: ["Dermatology"] },
  { pattern: /치과|덴탈|치과의원/i, specialties: ["Dentistry"] },
  { pattern: /안과|eye/i, specialties: ["Ophthalmology"] },
  { pattern: /이비인후|이비/i, specialties: ["ENT"] },
  { pattern: /정형|관절|스포츠/i, specialties: ["Orthopedics"] },
  { pattern: /내과/i, specialties: ["Internal Medicine"] },
  { pattern: /외과/i, specialties: ["General Surgery"] },
  { pattern: /응급/i, specialties: ["Emergency"] },
  { pattern: /심장|심혈관|심장혈관/i, specialties: ["Cardiology"] },
  { pattern: /뇌|신경/i, specialties: ["Neurology"] },
  { pattern: /산부인과|여성|산과|부인/i, specialties: ["Women's Health", "Obstetrics & Gynecology"] },
  { pattern: /소아|소아과|어린이|키즈/i, specialties: ["Pediatrics"] },
  { pattern: /비뇨|비뇨기/i, specialties: ["Urology"] },
  { pattern: /재활|물리치료/i, specialties: ["Rehabilitation"] },
  { pattern: /한방|한의|한의원|한방병원/i, specialties: ["Oriental Medicine"] },
  { pattern: /종합|센터/i, specialties: ["General Medicine"] },
]

const normalizeLabel = (value?: string): string | null => {
  if (!value) return null
  const trimmed = value.trim()
  const normalizedKey = trimmed.replace(/\s|[()]/g, "")
  const noParens = trimmed.replace(/[()]/g, "")
  return languageLabelMap[normalizedKey] ?? languageLabelMap[trimmed] ?? languageLabelMap[noParens] ?? noParens
}

const deriveSpecialties = (raw: RawHospital): string[] => {
  const specialties = new Set<string>()
  const source = `${raw.name} ${raw.type}`.trim()

  for (const { pattern, specialties: labels } of specialtyPatterns) {
    if (pattern.test(source)) {
      labels.forEach((label) => specialties.add(label))
    }
  }

  const mappedByType = typeSpecialtyMap[raw.type as keyof typeof typeSpecialtyMap]
  if (mappedByType) {
    mappedByType.forEach((label) => specialties.add(label))
  }

  if (specialties.size === 0) {
    specialties.add("General Medicine")
  }

  return Array.from(specialties)
}

const hospitalImages = [
  "/modern-hospital.png",
  "/medical-facility.jpg",
  "/healthcare-building.jpg",
  "/hospital-clinic.jpg",
  "/modern-medical-center.png",
  "/healthcare-professional-male.jpg",
  "/healthcare-professional-female.jpg",
  "/healthcare-professional-woman.jpg",
]

export const hospitals: Hospital[] = rawHospitals.map((hospital, index) => {
  const image = hospitalImages[index % hospitalImages.length]
  const languages = (hospital.languages ?? [])
    .map((lang) => normalizeLabel(lang) ?? lang?.trim())
    .filter((lang): lang is string => Boolean(lang))

  const targetCountries = (hospital.target_countries ?? [])
    .map((country) => normalizeLabel(country) ?? country?.trim())
    .filter((country): country is string => Boolean(country))

  return {
    id: (index + 1).toString(),
    name: hospital.name.trim(),
    address: hospital.address?.trim() ?? "",
    phone: hospital.phone?.trim() ?? "",
    region: hospital.region?.trim() ?? "",
    type: hospital.type?.trim() ?? "",
    languages,
    targetCountries,
    specialties: deriveSpecialties(hospital),
    distance: typeof hospital.distance_km === "number" ? hospital.distance_km : null,
    hasTranslator: Boolean(hospital.translator_available),
    rating: typeof hospital.rating === "number" ? hospital.rating : 0,
    image,
  }
})

export const languages = Array.from(
  new Set(hospitals.flatMap((hospital) => hospital.languages)),
).sort()

export const specialties = Array.from(
  new Set(hospitals.flatMap((hospital) => hospital.specialties)),
).sort()

export const regions = Array.from(new Set(hospitals.map((hospital) => hospital.region).filter(Boolean))).sort()

export const translators: Translator[] = [
  {
    id: "t1",
    name: "AI Medical Assistant",
    languages: ["English (US)", "Chinese (Mainland)", "Japanese", "Vietnamese", "Thai"],
    type: "ai",
    rating: 4.9,
    available: true,
    specialization: "Real-time translation",
  },
  {
    id: "t2",
    name: "Sarah Johnson",
    languages: ["English (US)", "Chinese (Mainland)"],
    type: "human",
    rating: 4.8,
    available: true,
    rate: 38000,
    specialization: "General medical consultation",
    image: "/healthcare-professional-woman.jpg",
  },
  {
    id: "t3",
    name: "Maria Santos",
    languages: ["Filipino", "English (US)", "Vietnamese"],
    type: "human",
    rating: 4.7,
    available: true,
    rate: 36000,
    specialization: "Pediatric care",
    image: "/healthcare-professional-female.jpg",
  },
  {
    id: "t4",
    name: "David Lee",
    languages: ["English (US)", "Japanese", "Chinese (Mainland)"],
    type: "human",
    rating: 4.9,
    available: false,
    rate: 40000,
    specialization: "Cardiology",
    image: "/healthcare-professional-male.jpg",
  },
  {
    id: "t5",
    name: "Minseo Park",
    languages: ["Korean", "English (US)", "Russian"],
    type: "human",
    rating: 4.6,
    available: true,
    rate: 35000,
    specialization: "Emergency & triage support",
    image: "/modern-hospital.png",
  },
  {
    id: "t6",
    name: "Kenji Nakamura",
    languages: ["Japanese", "Korean", "English (US)"],
    type: "human",
    rating: 4.8,
    available: true,
    rate: 37000,
    specialization: "Surgical interpretation",
    image: "/medical-facility.jpg",
  },
  {
    id: "t7",
    name: "Srey Leak Chou",
    languages: ["Khmer", "Vietnamese", "English (US)"],
    type: "human",
    rating: 4.7,
    available: true,
    rate: 32000,
    specialization: "Maternity & neonatal care",
    image: "/hospital-clinic.jpg",
  },
  {
    id: "t8",
    name: "Farah Al-Hassan",
    languages: ["Arabic (Middle East)", "English (US)", "Korean"],
    type: "human",
    rating: 4.85,
    available: true,
    rate: 38000,
    specialization: "Oncology & chronic conditions",
    image: "/modern-medical-center.png",
  },
]
