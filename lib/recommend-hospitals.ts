import type { Hospital } from "@/lib/data"
import { hospitals } from "@/lib/data"

const symptomToSpecialtyMap: Record<string, string[]> = {
  "heart|chest pain|cardiac|blood pressure|palpitation": ["Cardiology"],
  "baby|child|kids|pediatric|infant": ["Pediatrics"],
  "bone|fracture|joint|back pain|sports injury|orthopedic": ["Orthopedics"],
  "emergency|urgent|accident|trauma|severe|er": ["Emergency", "Trauma"],
  "skin|rash|acne|dermatology|psoriasis": ["Dermatology"],
  "pregnant|pregnancy|women|gynecology|obstetrics|prenatal": ["Women's Health", "Obstetrics & Gynecology"],
  "ear|nose|throat|ent|hearing|sinus": ["ENT"],
  "surgery|operation|surgical|surgeon": ["General Surgery", "Orthopedic Surgery"],
  "brain|neurolog|seizure|stroke|memory": ["Neurology"],
  "cancer|oncology|tumor|chemotherapy": ["Oncology"],
  "tooth|teeth|dental|dentist|gum": ["Dentistry"],
  "eye|vision|ophthalmology|glasses|cataract|lasik": ["Ophthalmology"],
  "urology|urinary|prostate|kidney|bladder": ["Urology"],
  "rehab|rehabilitation|therapy|physical therapy|physio": ["Rehabilitation"],
  "oriental|herbal|acupuncture|hanbang|traditional": ["Oriental Medicine"],
  "plastic|cosmetic|aesthetic|beauty|botox": ["Plastic Surgery", "Cosmetic Surgery", "Dermatology"],
  "lung|respiratory|pulmonary|asthma": ["Pulmonology"],
  "digestive|stomach|gastro|abdomen|liver|hepatic": ["Gastroenterology"],
  "general|checkup|consultation|fever|cold|flu|clinic": ["General Medicine"],
}

const languageKeywordMap: Record<string, string[]> = {
  chinese: ["Chinese (Mainland)", "Chinese (Hong Kong)"],
  "chinese language": ["Chinese (Mainland)"],
  mandarin: ["Chinese (Mainland)"],
  cantonese: ["Chinese (Hong Kong)"],
  "중국어": ["Chinese (Mainland)", "Chinese (Hong Kong)"],
  "중국": ["Chinese (Mainland)", "Chinese (Hong Kong)"],
  english: ["English (US)", "English (Singapore)"],
  "영어": ["English (US)", "English (Singapore)"],
  japanese: ["Japanese"],
  "일본어": ["Japanese"],
  korean: ["Korean"],
  "한국어": ["Korean"],
  vietnamese: ["Vietnamese"],
  "베트남어": ["Vietnamese"],
  thai: ["Thai"],
  "태국어": ["Thai"],
  filipino: ["Filipino"],
  tagalog: ["Filipino"],
  "필리핀어": ["Filipino"],
  russian: ["Russian", "Russian (CIS)"],
  "러시아어": ["Russian", "Russian (CIS)"],
  mongolian: ["Mongolian"],
  "몽골어": ["Mongolian"],
  indonesian: ["Indonesian"],
  malay: ["Malay"],
  spanish: ["Spanish"],
  "스페인어": ["Spanish"],
  arabic: ["Arabic (Middle East)"],
  "아랍어": ["Arabic (Middle East)"],
  laos: ["Lao"],
  lao: ["Lao"],
  "라오스어": ["Lao"],
}

const regionKeywordMap: Record<string, string[]> = {
  서울: ["seoul", "서울"],
  부산: ["busan", "부산"],
  인천: ["incheon", "인천"],
  대구: ["daegu", "대구"],
  대전: ["daejeon", "대전"],
  울산: ["ulsan", "울산"],
  광주: ["gwangju", "광주"],
  "세종특별자치시": ["sejong", "세종"],
  경기: ["gyeonggi", "경기"],
  강원: ["gangwon", "강원"],
  충북: ["chungbuk", "충북"],
  충남: ["chungnam", "충남"],
  전북: ["jeonbuk", "전북"],
  전남: ["jeonnam", "전남"],
  경북: ["gyeongbuk", "경북"],
  경남: ["gyeongnam", "경남"],
  제주: ["jeju", "제주"],
}

interface RecommendationContext {
  specialties: string[]
  languages: string[]
  regions: string[]
  needsTranslator: boolean
  rawQuery: string
}

const extractContext = (query: string): RecommendationContext => {
  const lower = query.toLowerCase()
  const specialties = new Set<string>()

  for (const [keywords, specialtyList] of Object.entries(symptomToSpecialtyMap)) {
    if (new RegExp(keywords, "i").test(lower)) {
      specialtyList.forEach((spec) => specialties.add(spec))
    }
  }

  const languages = new Set<string>()
  for (const [keyword, languageList] of Object.entries(languageKeywordMap)) {
    if (lower.includes(keyword)) {
      languageList.forEach((lang) => languages.add(lang))
    }
  }

  const regions = new Set<string>()
  for (const [region, keywords] of Object.entries(regionKeywordMap)) {
    if (keywords.some((keyword) => lower.includes(keyword))) {
      regions.add(region)
    }
  }

  const needsTranslator = /\btranslator\b|\btranslation\b|통역|번역/.test(lower)

  return {
    specialties: Array.from(specialties),
    languages: Array.from(languages),
    regions: Array.from(regions),
    needsTranslator,
    rawQuery: lower,
  }
}

const scoreHospital = (hospital: Hospital, context: RecommendationContext) => {
  let score = 0

  if (context.specialties.length > 0) {
    const specialtyMatchCount = hospital.specialties.filter((spec) =>
      context.specialties.some((target) => spec.toLowerCase().includes(target.toLowerCase())),
    ).length
    score += specialtyMatchCount * 4
  }

  if (context.languages.length > 0) {
    const languageMatchCount = hospital.languages.filter((lang) =>
      context.languages.some((target) => lang.toLowerCase().includes(target.toLowerCase())),
    ).length
    score += languageMatchCount * 3
  }

  if (context.regions.length > 0 && hospital.region) {
    if (context.regions.includes(hospital.region)) {
      score += 3
    }
  }

  if (context.needsTranslator && hospital.hasTranslator) {
    score += 2
  } else if (hospital.hasTranslator) {
    score += 1
  }

  if (context.rawQuery) {
    const nameMatch = hospital.name.toLowerCase().includes(context.rawQuery)
    if (nameMatch) score += 3

    const addressMatch = hospital.address.toLowerCase().includes(context.rawQuery)
    if (addressMatch) score += 2

    if (hospital.type && context.rawQuery.includes(hospital.type.toLowerCase())) {
      score += 1
    }
  }

  score += hospital.rating ?? 0

  if (hospital.targetCountries.length > 0) {
    const matchedTargets = hospital.targetCountries.filter((country) =>
      context.rawQuery.includes(country.toLowerCase()),
    ).length
    score += matchedTargets * 2
  }

  return score
}

export function recommendHospitals(query: string, limit = 5): Hospital[] {
  const trimmedQuery = query.trim()
  if (!trimmedQuery) {
    return hospitals.slice(0, limit)
  }

  const context = extractContext(trimmedQuery)

  const scoredHospitals = hospitals
    .map((hospital) => ({
      hospital,
      score: scoreHospital(hospital, context),
    }))
    .filter(({ score }) => score > 0)

  const sorted =
    scoredHospitals.length > 0
      ? scoredHospitals.sort((a, b) => b.score - a.score)
      : hospitals
          .map((hospital) => ({
            hospital,
            score: (hospital.hasTranslator ? 1 : 0) * 2 + (hospital.rating ?? 0),
          }))
          .sort((a, b) => b.score - a.score)

  return sorted.slice(0, limit).map(({ hospital }) => hospital)
}

export function buildHospitalSummary(hospitals: Hospital[]): string {
  if (hospitals.length === 0) {
    return "[]"
  }

  const payload = hospitals.map((hospital) => ({
    id: hospital.id,
    name: hospital.name,
    address: hospital.address,
    phone: hospital.phone,
    region: hospital.region,
    type: hospital.type,
    languages: hospital.languages,
    specialties: hospital.specialties,
    hasTranslator: hospital.hasTranslator,
    rating: hospital.rating,
    distance: hospital.distance,
    targetCountries: hospital.targetCountries,
  }))

  return JSON.stringify(payload, null, 2)
}

