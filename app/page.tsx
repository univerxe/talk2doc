"use client"

import { useState } from "react"
import Image from "next/image"
import { MapPin, MessageCircle, Heart, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import HospitalSearch from "@/components/hospital-search"
import TranslationServices from "@/components/translation-services"
import LanguageSwitcher from "@/components/language-switcher"
import { Chatbot } from "@/components/chatbot"

export default function Home() {
  const [language, setLanguage] = useState("English")
  const [activeTab, setActiveTab] = useState<"search" | "translator">("search")

  const translations = {
    English: {
      title: "Talk2Doc",
      subtitle: "Find care that speaks your language.",
      description:
        "A multilingual healthcare platform for foreigners in Korea.",
      search: "Hospital Search",
      translator: "Translation Services",
      searchPlaceholder: "Search hospitals...",
      filterBtn: "Filter",
      registerHospital: "Register Hospital",
      myProfile: "My Profile",
    },
    Korean: {
      title: "Talk2Doc",
      subtitle: "당신의 언어로 의료 서비스 찾기",
      description: "근처 병원과 의료 서비스를 검색하세요. AI 번역 및 공인 번역사에게 접근할 수 있습니다.",
      search: "병원 검색",
      translator: "번역 서비스",
      searchPlaceholder: "병원 검색...",
      filterBtn: "필터",
      registerHospital: "병원 등록",
      myProfile: "내 프로필",
    },
    Chinese: {
      title: "Talk2Doc",
      subtitle: "用您的语言查找医疗保健",
      description: "搜索附近的医院和医疗保健服务。获取AI翻译和认证翻译人员。",
      search: "医院搜索",
      translator: "翻译服务",
      searchPlaceholder: "搜索医院...",
      filterBtn: "筛选",
      registerHospital: "注册医院",
      myProfile: "我的个人资料",
    },
    Vietnamese: {
      title: "Talk2Doc",
      subtitle: "Tìm Dịch Vụ Chăm Sóc Sức Khỏe Bằng Ngôn Ngữ Của Bạn",
      description:
        "Tìm kiếm bệnh viện và dịch vụ chăm sóc sức khỏe gần bạn. Tiếp cận dịch vụ dịch thuật AI và các dịch giả được chứng nhận.",
      search: "Tìm Bệnh Viện",
      translator: "Dịch Vụ Dịch Thuật",
      searchPlaceholder: "Tìm kiếm bệnh viện...",
      filterBtn: "Lọc",
      registerHospital: "Đăng Ký Bệnh Viện",
      myProfile: "Hồ Sơ Của Tôi",
    },
    Thai: {
      title: "Talk2Doc",
      subtitle: "ค้นหาบริการสุขภาพในภาษาของคุณ",
      description: "ค้นหาโรงพยาบาลและบริการสุขภาพใกล้คุณ เข้าถึงการแปลภาษา AI และนักแปลที่ได้รับการรับรอง",
      search: "ค้นหาโรงพยาบาล",
      translator: "บริการแปลภาษา",
      searchPlaceholder: "ค้นหาโรงพยาบาล...",
      filterBtn: "ตัวกรอง",
      registerHospital: "ลงทะเบียนโรงพยาบาล",
      myProfile: "โปรไฟล์ของฉัน",
    },
    Uzbek: {
      title: "Talk2Doc",
      subtitle: "O'z Tilingizda Sog'liqni Saqlash Xizmatini Toping",
      description:
        "Yaqin atrofda shifa-askorlar va sog'liqni saqlash xizmatlarini qidiring. Sun'iy intellekt tarjimasi va sertifikatlangan tarjimonlarga kirish.",
      search: "Shifoxona Qidiruvi",
      translator: "Tarjima Xizmatlari",
      searchPlaceholder: "Shifoxona qidiring...",
      filterBtn: "Filtr",
      registerHospital: "Shifoxonani Ro'yxatga Olish",
      myProfile: "Mening Profilim",
    },
    Nepali: {
      title: "Talk2Doc",
      subtitle: "आफनो भाषामा स्वास्थ्य सेवा खोजी",
      description: "तपाइंलाई नजिकको अस्पताल र स्वास्थ्य सेवा खोजी। AI अनुवाद र प्रमाणित अनुवादकहरू प्रयोग गर्नुहोस्।",
      search: "अस्पताल खोजी",
      translator: "अनुवाद सेवाएँ",
      searchPlaceholder: "अस्पताल खोजी गर्नुहोस्...",
      filterBtn: "फिल्टर",
      registerHospital: "अस्पताल दर्ता गर्नुहोस्",
      myProfile: "मेरो प्रोफाइल",
    },
    Indonesian: {
      title: "Talk2Doc",
      subtitle: "Temukan Perawatan Kesehatan dalam Bahasa Anda",
      description:
        "Cari rumah sakit dan layanan kesehatan di dekat Anda. Akses terjemahan AI dan penerjemah bersertifikat.",
      search: "Pencarian Rumah Sakit",
      translator: "Layanan Terjemahan",
      searchPlaceholder: "Cari rumah sakit...",
      filterBtn: "Filter",
      registerHospital: "Daftar Rumah Sakit",
      myProfile: "Profil Saya",
    },
    Filipino: {
      title: "Talk2Doc",
      subtitle: "Hanapin ang Healthcare sa Iyong Wika",
      description:
        "Maghanap ng mga ospital at serbisyong medikal malapit sa iyo. I-access ang AI translation at mga sertipikadong tagasalin.",
      search: "Paghahanap ng Ospital",
      translator: "Serbisyo ng Pagsasalin",
      searchPlaceholder: "Maghanap ng ospital...",
      filterBtn: "I-filter",
      registerHospital: "Magparehistro ng Ospital",
      myProfile: "Ang Aking Profile",
    },
    Russian: {
      title: "Talk2Doc",
      subtitle: "Найти медицинские услуги на вашем языке",
      description:
        "Найдите больницы и услуги здравоохранения рядом с вами. Получите доступ к переводу на основе ИИ и сертифицированным переводчикам.",
      search: "Поиск Больниц",
      translator: "Услуги Перевода",
      searchPlaceholder: "Поиск больниц...",
      filterBtn: "Фильтр",
      registerHospital: "Регистрация Больницы",
      myProfile: "Мой Профиль",
    },
    Japanese: {
      title: "Talk2Doc",
      subtitle: "あなたの言語で医療を見つける",
      description: "近くの病院と医療サービスを検索してください。AI翻訳と認定翻訳者にアクセスしてください。",
      search: "病院検索",
      translator: "翻訳サービス",
      searchPlaceholder: "病院を検索...",
      filterBtn: "フィルター",
      registerHospital: "病院登録",
      myProfile: "マイプロフィール",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.English

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-[#f0f9ff]">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-white/40 shadow-[0_10px_30px_rgba(15,118,230,0.08)]">
        <div className="container mx-auto px-3 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-9 h-9 md:w-11 md:h-11 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Talk2Doc logo"
                fill
                className="object-contain drop-shadow-[0_12px_25px_rgba(0,122,255,0.35)]"
                priority
              />
            </div>
            <h1 className="text-xl md:text-2xl font-semibold text-[#0b1f41] tracking-tight truncate">{t.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/profile" className="hidden sm:block">
              <Button
                variant="outline"
                size="sm"
                className="btn-glass gap-2 text-xs md:text-sm bg-white/40 border-white/20 text-[#0b1f41]"
              >
                <Heart className="w-4 h-4" />
                <span className="hidden md:inline">{t.myProfile}</span>
              </Button>
            </Link>
            <Link href="/register" className="hidden sm:block">
              <Button
                variant="outline"
                size="sm"
                className="btn-glass gap-2 text-xs md:text-sm bg-white/40 border-white/20 text-[#0b1f41]"
              >
                <Building2 className="w-4 h-4" />
                <span className="hidden md:inline">{t.registerHospital}</span>
              </Button>
            </Link>
            <LanguageSwitcher language={language} onLanguageChange={setLanguage} />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-3 md:px-6 py-8 md:py-14">
        <div className="text-center mb-8 md:mb-12 animate-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#0b1f41] mb-3 md:mb-4 text-balance">{t.subtitle}</h2>
          <p className="text-base md:text-lg text-[#3a4d6a] mb-6 md:mb-8 max-w-2xl mx-auto">{t.description}</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 justify-center flex-wrap">
          <Button
            onClick={() => setActiveTab("search")}
            variant={activeTab === "search" ? "default" : "outline"}
            className="gap-2 text-xs md:text-sm transition-all duration-300 ease-out active:scale-95"
          >
            <MapPin className="w-4 h-4" />
            <span className="hidden sm:inline">{t.search}</span>
            <span className="sm:hidden">Search</span>
          </Button>
          <Button
            onClick={() => setActiveTab("translator")}
            variant={activeTab === "translator" ? "default" : "outline"}
            className="gap-2 text-xs md:text-sm transition-all duration-300 ease-out active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">{t.translator}</span>
            <span className="sm:hidden">Translate</span>
          </Button>
        </div>

        {/* Content Area */}
        {activeTab === "search" && <HospitalSearch language={language} />}
        {activeTab === "translator" && <TranslationServices language={language} />}
        {/* {activeTab === "medical" && <MedicalRecords language={language} />} */}
        <div className="mt-16 space-y-8">
          <div className="text-center space-y-3">
            <h3 className="text-3xl md:text-4xl font-semibold text-[#0b1f41] tracking-tight">How Talk2Doc Works</h3>
            <p className="text-sm md:text-base text-[#54729c] max-w-3xl mx-auto">
              From symptom check to review, the journey is tailored for international patients who need accessible
              healthcare in Korea.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                step: "01",
                title: "Share Your Details",
                description: "Select your preferred language and location so we can personalize recommendations.",
                highlight: "Find hospitals in your language",
              },
              {
                step: "02",
                title: "Describe Symptoms",
                description: "Chat with our AI assistant to explain what you're feeling in your own words.",
                highlight: "AI assistant understands multiple languages",
              },
              {
                step: "03",
                title: "Book Support",
                description: "Choose a hospital or translator and confirm an appointment on your schedule.",
                highlight: "Instant booking with translation-ready staff",
              },
              {
                step: "04",
                title: "Share Feedback",
                description: "After your visit, rate the experience so the community can benefit too.",
                highlight: "Help other foreigners navigate care",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative glass-panel rounded-3xl p-6 md:p-7 shadow-[0_18px_45px_rgba(0,122,255,0.12)] card-hover"
              >
                <span className="absolute -top-4 left-6 text-6xl font-bold text-[#d7e5fb]">{item.step}</span>
                <div className="relative space-y-4">
                  <h4 className="text-xl font-semibold text-[#0b1f41]">{item.title}</h4>
                  <p className="text-sm text-[#587093] leading-relaxed">{item.description}</p>
                  <div className="rounded-2xl bg-gradient-to-r from-[#007aff]/10 to-[#2bb3f3]/10 px-4 py-3 text-xs font-medium text-[#0b1f41]">
                    {item.highlight}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary/5 border-t border-border mt-16">
        <div className="container mx-auto px-3 md:px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">About Talk2Doc</h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                Connecting people with quality healthcare services and professional translation support.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">Services</h3>
              <ul className="text-xs md:text-sm text-muted-foreground space-y-1 md:space-y-2">
                <li>{t.search}</li>
                <li>AI Translation</li>
                <li>Professional Translators</li>
                <li>{t.registerHospital}</li>
                <li>Medical Hub</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">Contact</h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                support@talk2doc.kr
                <br />
                +82-2-XXXX-XXXX
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-6 md:pt-8 text-center text-xs md:text-sm text-muted-foreground">
            <p>&copy; 2025 Talk2Doc. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Chatbot language={language} />
    </div>
  )
}
