"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  MapPin,
  Star,
  Heart,
  Stethoscope,
  Phone,
  MapPinIcon,
  Compass,
  Navigation,
  Filter,
  Languages,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { hospitals, languages, specialties, regions } from "@/lib/data"

interface HospitalSearchProps {
  language: string
}

export default function HospitalSearch({ language }: HospitalSearchProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("")
  const [favorites, setFavorites] = useState<string[]>([])
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [sortBy, setSortBy] = useState<"distance" | "rating">("distance")

  const translations = {
    English: {
      searchPlaceholder: "Search hospitals or location...",
      allLanguages: "All Languages",
      allSpecialties: "All Specialties",
      viewDetails: "View Details",
      allRegions: "All Regions",
      nearest: "Nearest",
      highestRated: "Highest Rated",
      found: "Found",
      hospital: "hospital",
      hospitals: "hospitals",
      languages: "Languages",
      translatorAvailable: "Translator Available",
      call: "Call",
      navigate: "Navigate",
      showOnMap: "Show on Map",
      noHospitals: "No hospitals found",
      tryAdjusting: "Try adjusting your search filters",
      kmAway: "km away",
      distanceUnavailable: "Distance unavailable",
      addressUnavailable: "Address unavailable",
      specialtiesLabel: "Specialties",
      regionLabel: "Region",
    },
    Korean: {
      searchPlaceholder: "병원 또는 위치 검색...",
      allLanguages: "모든 언어",
      allSpecialties: "모든 전문 분야",
      viewDetails: "자세히 보기",
      allRegions: "모든 지역",
      nearest: "가까운 순",
      highestRated: "평점 높은 순",
      found: "발견됨",
      hospital: "병원",
      hospitals: "병원",
      languages: "언어",
      translatorAvailable: "통역사 이용 가능",
      call: "전화",
      navigate: "길찾기",
      showOnMap: "지도 보기",
      noHospitals: "병원을 찾을 수 없습니다",
      tryAdjusting: "검색 필터를 조정해 보세요",
      kmAway: "km 거리",
      distanceUnavailable: "거리 정보 없음",
      addressUnavailable: "주소 정보 없음",
      specialtiesLabel: "전문 분야",
      regionLabel: "지역",
    },
    Chinese: {
      searchPlaceholder: "搜索医院或位置...",
      allLanguages: "所有语言",
      allSpecialties: "所有专科",
      viewDetails: "查看详情",
      allRegions: "所有地区",
      nearest: "最近",
      highestRated: "评分最高",
      found: "找到",
      hospital: "医院",
      hospitals: "医院",
      languages: "语言",
      translatorAvailable: "有翻译",
      call: "致电",
      navigate: "导航",
      showOnMap: "查看地图",
      noHospitals: "未找到医院",
      tryAdjusting: "尝试调整搜索筛选",
      kmAway: "公里远",
      distanceUnavailable: "距离不可用",
      addressUnavailable: "地址不可用",
      specialtiesLabel: "专科",
      regionLabel: "地区",
    },
    Vietnamese: {
      searchPlaceholder: "Tìm kiếm bệnh viện hoặc vị trí...",
      allLanguages: "Tất Cả Ngôn Ngữ",
      allSpecialties: "Tất Cả Chuyên Khoa",
      viewDetails: "Xem Chi Tiết",
      allRegions: "Tất Cả Khu Vực",
      nearest: "Gần Nhất",
      highestRated: "Đánh Giá Cao Nhất",
      found: "Đã tìm thấy",
      hospital: "bệnh viện",
      hospitals: "bệnh viện",
      languages: "Ngôn Ngữ",
      translatorAvailable: "Có Phiên Dịch",
      call: "Gọi",
      navigate: "Điều Hướng",
      showOnMap: "Xem Bản Đồ",
      noHospitals: "Không tìm thấy bệnh viện",
      tryAdjusting: "Thử điều chỉnh bộ lọc tìm kiếm",
      kmAway: "km xa",
      distanceUnavailable: "Khoảng cách không có",
      addressUnavailable: "Địa chỉ không có",
      specialtiesLabel: "Chuyên khoa",
      regionLabel: "Khu vực",
    },
    Thai: {
      searchPlaceholder: "ค้นหาโรงพยาบาลหรือสถานที่...",
      allLanguages: "ทุกภาษา",
      allSpecialties: "ทุกความเชี่ยวชาญ",
      viewDetails: "ดูรายละเอียด",
      allRegions: "ทุกภูมิภาค",
      nearest: "ใกล้ที่สุด",
      highestRated: "คะแนนสูงสุด",
      found: "พบ",
      hospital: "โรงพยาบาล",
      hospitals: "โรงพยาบาล",
      languages: "ภาษา",
      translatorAvailable: "มีล่าม",
      call: "โทร",
      navigate: "นำทาง",
      showOnMap: "แสดงบนแผนที่",
      noHospitals: "ไม่พบโรงพยาบาล",
      tryAdjusting: "ลองปรับตัวกรองการค้นหา",
      kmAway: "กม. ห่าง",
      distanceUnavailable: "ไม่มีข้อมูลระยะทาง",
      addressUnavailable: "ไม่มีข้อมูลที่อยู่",
      specialtiesLabel: "ความเชี่ยวชาญ",
      regionLabel: "ภูมิภาค",
    },
    Uzbek: {
      searchPlaceholder: "Shifoxona yoki joylashuvni qidiring...",
      allLanguages: "Barcha Tillar",
      allSpecialties: "Barcha Mutaxassisliklar",
      viewDetails: "Batafsil Ko‘rish",
      allRegions: "Barcha Hududlar",
      nearest: "Eng Yaqin",
      highestRated: "Eng Yuqori Baholangan",
      found: "Topildi",
      hospital: "shifoxona",
      hospitals: "shifoxonalar",
      languages: "Tillar",
      translatorAvailable: "Tarjimon Mavjud",
      call: "Qo'ng'iroq Qilish",
      navigate: "Yo'nalish",
      showOnMap: "Xaritada ko‘rsatish",
      noHospitals: "Shifoxonalar topilmadi",
      tryAdjusting: "Qidiruv filtrlarini o'zgartirib ko'ring",
      kmAway: "km uzoqlikda",
      distanceUnavailable: "Masofa mavjud emas",
      addressUnavailable: "Manzil mavjud emas",
      specialtiesLabel: "Mutaxassisliklar",
      regionLabel: "Hudud",
    },
    Nepali: {
      searchPlaceholder: "अस्पताल वा स्थान खोज्नुहोस्...",
      allLanguages: "सबै भाषाहरू",
      allSpecialties: "सबै विशेषज्ञता",
      viewDetails: "विवरण हेर्नुहोस्",
      allRegions: "सबै क्षेत्र",
      nearest: "सबैभन्दा नजिक",
      highestRated: "सबैभन्दा उच्च मूल्याङ्कन",
      found: "फेला पर्‍यो",
      hospital: "अस्पताल",
      hospitals: "अस्पतालहरू",
      languages: "भाषाहरू",
      translatorAvailable: "अनुवादक उपलब्ध",
      call: "कल गर्नुहोस्",
      navigate: "नेभिगेट गर्नुहोस्",
      showOnMap: "नक्शामा देखाउनुहोस्",
      noHospitals: "अस्पतालहरू फेला परेनन्",
      tryAdjusting: "खोज फिल्टरहरू समायोजन गर्ने प्रयास गर्नुहोस्",
      kmAway: "किमी टाढा",
      distanceUnavailable: "दूरी उपलब्ध छैन",
      addressUnavailable: "ठेगाना उपलब्ध छैन",
      specialtiesLabel: "विशेषज्ञता",
      regionLabel: "क्षेत्र",
    },
    Indonesian: {
      searchPlaceholder: "Cari rumah sakit atau lokasi...",
      allLanguages: "Semua Bahasa",
      allSpecialties: "Semua Spesialisasi",
      viewDetails: "Lihat Detail",
      allRegions: "Semua Wilayah",
      nearest: "Terdekat",
      highestRated: "Rating Tertinggi",
      found: "Ditemukan",
      hospital: "rumah sakit",
      hospitals: "rumah sakit",
      languages: "Bahasa",
      translatorAvailable: "Penerjemah Tersedia",
      call: "Telepon",
      navigate: "Navigasi",
      showOnMap: "Tampilkan Peta",
      noHospitals: "Tidak ada rumah sakit ditemukan",
      tryAdjusting: "Coba sesuaikan filter pencarian",
      kmAway: "km jauhnya",
      distanceUnavailable: "Jarak tidak tersedia",
      addressUnavailable: "Alamat tidak tersedia",
      specialtiesLabel: "Spesialisasi",
      regionLabel: "Wilayah",
    },
    Filipino: {
      searchPlaceholder: "Maghanap ng ospital o lokasyon...",
      allLanguages: "Lahat ng Wika",
      allSpecialties: "Lahat ng Specialty",
      viewDetails: "Tingnan ang Detalye",
      allRegions: "Lahat ng Rehiyon",
      nearest: "Pinakamalapit",
      highestRated: "Pinakamataas na Rating",
      found: "Nahanap",
      hospital: "ospital",
      hospitals: "ospital",
      languages: "Wika",
      translatorAvailable: "May Tagasalin",
      call: "Tumawag",
      navigate: "Mag-navigate",
      showOnMap: "Ipakita sa Mapa",
      noHospitals: "Walang nahanap na ospital",
      tryAdjusting: "Subukang ayusin ang mga filter sa paghahanap",
      kmAway: "km ang layo",
      distanceUnavailable: "Walang impormasyon sa distansya",
      addressUnavailable: "Walang impormasyon sa address",
      specialtiesLabel: "Mga Espesyalidad",
      regionLabel: "Rehiyon",
    },
    Russian: {
      searchPlaceholder: "Поиск больниц или местоположения...",
      allLanguages: "Все Языки",
      allSpecialties: "Все Специальности",
      viewDetails: "Подробнее",
      allRegions: "Все Регионы",
      nearest: "Ближайшие",
      highestRated: "С Высшим Рейтингом",
      found: "Найдено",
      hospital: "больница",
      hospitals: "больниц",
      languages: "Языки",
      translatorAvailable: "Переводчик Доступен",
      call: "Позвонить",
      navigate: "Маршрут",
      showOnMap: "Показать на карте",
      noHospitals: "Больницы не найдены",
      tryAdjusting: "Попробуйте изменить фильтры поиска",
      kmAway: "км",
      distanceUnavailable: "Расстояние недоступно",
      addressUnavailable: "Адрес недоступен",
      specialtiesLabel: "Специальности",
      regionLabel: "Регион",
    },
    Japanese: {
      searchPlaceholder: "病院または場所を検索...",
      allLanguages: "すべての言語",
      allSpecialties: "すべての専門",
      viewDetails: "詳細を見る",
      allRegions: "すべての地域",
      nearest: "最寄り",
      highestRated: "最高評価",
      found: "見つかりました",
      hospital: "病院",
      hospitals: "病院",
      languages: "言語",
      translatorAvailable: "通訳あり",
      call: "電話",
      navigate: "ナビ",
      showOnMap: "地図で表示",
      noHospitals: "病院が見つかりませんでした",
      tryAdjusting: "検索フィルターを調整してみてください",
      kmAway: "km離れた",
      distanceUnavailable: "距離情報なし",
      addressUnavailable: "住所情報なし",
      specialtiesLabel: "専門分野",
      regionLabel: "地域",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.English

  const filteredHospitals = useMemo(() => {
    const term = searchTerm.toLowerCase()
    const filtered = hospitals.filter((hospital) => {
      const matchesSearch =
        hospital.name.toLowerCase().includes(term) ||
        hospital.address.toLowerCase().includes(term) ||
        hospital.region.toLowerCase().includes(term) ||
        hospital.type.toLowerCase().includes(term)
      const matchesLanguage = !selectedLanguage || hospital.languages.includes(selectedLanguage)
      const matchesSpecialty = !selectedSpecialty || hospital.specialties.includes(selectedSpecialty)
      const matchesRegion = !selectedRegion || hospital.region === selectedRegion
      return matchesSearch && matchesLanguage && matchesSpecialty && matchesRegion
    })

    return filtered.sort((a, b) => {
      if (sortBy === "distance") {
        const distanceA = a.distance ?? Number.POSITIVE_INFINITY
        const distanceB = b.distance ?? Number.POSITIVE_INFINITY
        return distanceA - distanceB
      }
      return b.rating - a.rating
    })
  }, [searchTerm, selectedLanguage, selectedSpecialty, selectedRegion, sortBy])

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  return (
    <div className="w-full">
      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-border p-4 md:p-6 mb-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <Input
              type="text"
              placeholder={t.searchPlaceholder}
              className="pl-10 h-12 rounded-lg transition-all duration-300 ease-out"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm transition-all duration-300 ease-out"
            >
              <option value="">{t.allLanguages}</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm transition-all duration-300 ease-out"
            >
              <option value="">{t.allSpecialties}</option>
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>

            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm transition-all duration-300 ease-out"
            >
              <option value="">{t.allRegions}</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "distance" | "rating")}
              className="px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm transition-all duration-300 ease-out col-span-2 md:col-span-1"
            >
              <option value="distance">{t.nearest}</option>
              <option value="rating">{t.highestRated}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground">
          {t.found} {filteredHospitals.length} {filteredHospitals.length !== 1 ? t.hospitals : t.hospital}
        </p>
      </div>

      {/* Hospital Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredHospitals.map((hospital, index) => (
          <Card
            key={hospital.id}
            className="overflow-hidden hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out"
            style={{
              animationDelay: `${index * 50}ms`,
            }}
          >
            {/* Image */}
            <div className="relative h-40 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
              <img
                src={hospital.image || "/placeholder.svg"}
                alt={hospital.name}
                className="w-full h-full object-cover transition-all duration-300 ease-out"
              />
              <button
                onClick={() => toggleFavorite(hospital.id)}
                className="absolute top-3 right-3 p-2 bg-white rounded-lg shadow hover:bg-muted transition-all duration-300 ease-out active:scale-95"
              >
                <Heart
                  className={`w-5 h-5 transition-all duration-300 ease-out ${
                    favorites.includes(hospital.id) ? "fill-destructive text-destructive" : "text-muted-foreground"
                  }`}
                />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-base md:text-lg text-foreground mb-2 line-clamp-2">{hospital.name}</h3>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(hospital.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">{hospital.rating}</span>
              </div>

              {/* Address */}
              <div className="flex gap-2 mb-3 text-sm text-muted-foreground">
                <MapPinIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div className="flex-1 space-y-1">
                  <span className="block line-clamp-2">
                    {hospital.address || t.addressUnavailable}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {hospital.region && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-full">
                        <Compass className="w-3 h-3" />
                        {hospital.region}
                      </span>
                    )}
                    {hospital.distance !== null ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-full">
                        <MapPin className="w-3 h-3" />
                        {hospital.distance.toFixed(1)} {t.kmAway}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-full">
                        <MapPin className="w-3 h-3" />
                        {t.distanceUnavailable}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-3">
                <p className="text-xs font-semibold text-muted-foreground mb-2">{t.specialtiesLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {hospital.specialties.slice(0, 3).map((spec) => (
                    <span key={spec} className="px-2 py-1 bg-secondary/20 text-secondary-foreground text-xs rounded-full">
                      {spec}
                    </span>
                  ))}
                  {hospital.specialties.length > 3 && (
                    <span className="px-2 py-1 bg-secondary/20 text-secondary-foreground text-xs rounded-full">
                      +{hospital.specialties.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Languages */}
              <div className="mb-3">
                <p className="text-xs font-semibold text-muted-foreground mb-2">{t.languages}</p>
                <div className="flex flex-wrap gap-2">
                  {hospital.languages.map(
                    (lang, i) =>
                      i < 2 && (
                        <span
                          key={lang}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                        >
                          {lang}
                        </span>
                      ),
                  )}
                  {hospital.languages.length > 2 && (
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                      +{hospital.languages.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* Translator Badge */}
              {hospital.hasTranslator && (
                <div className="flex items-center gap-2 mb-4 p-2 bg-accent/10 rounded-lg">
                  <Stethoscope className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-xs font-medium text-accent truncate">{t.translatorAvailable}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="gap-1 text-xs md:text-sm bg-transparent">
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.call}</span>
                </Button>
                <Button size="sm" asChild className="gap-1 text-xs md:text-sm">
                  <Link href={`/hospitals/${hospital.id}`}>
                    <MapPin className="w-4 h-4" />
                    <span className="hidden sm:inline">{t.viewDetails}</span>
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredHospitals.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-lg font-medium">{t.noHospitals}</p>
          <p className="text-muted-foreground text-sm">{t.tryAdjusting}</p>
        </div>
      )}
    </div>
  )
}
