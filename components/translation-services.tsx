"use client"

import { useState } from "react"
import { Users, Volume2, Zap, Clock, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { translators } from "@/lib/data"

interface TranslationServicesProps {
  language: string
}

export default function TranslationServices({ language }: TranslationServicesProps) {
  const [message, setMessage] = useState("")
  const [translatedMessage, setTranslatedMessage] = useState("")
  const [activeTranslatorTab, setActiveTranslatorTab] = useState("ai")

  const aiTranslator = translators.find((t) => t.type === "ai")
  const humanTranslators = translators.filter((t) => t.type === "human")

  const handleTranslate = () => {
    if (message) {
      setTranslatedMessage(`[Korean Translation] ${message}`)
    }
  }

  const translations = {
    English: {
      aiTranslator: "AI Translator",
      humanTranslator: "Human Translator",
      realTime: "Real-Time Translation",
      bookNow: "Book Now",
      hourly: "/hour",
      available: "Available",
      unavailable: "Unavailable",
      messageHere: "Type your message here...",
      translate: "Translate",
      originalMessage: "Original Message",
      translatedMessage: "Translated Message",
      aiTranslationNote:
        "AI Translation provides instant medical terminology translation. Perfect for quick consultations.",
      startSession: "Start Free Session",
      languages: "Languages",
      specialization: "Specialization",
      busy: "Busy",
      instantAI: "Instant AI Translation",
      instantAIDesc: "Real-time translation powered by advanced AI",
      certifiedPro: "Certified Professionals",
      certifiedProDesc: "Experienced medical translators available 24/7",
      videoInPerson: "Video & In-Person",
      videoInPersonDesc: "Choose virtual or on-site translation services",
    },
    Korean: {
      aiTranslator: "AI 번역가",
      humanTranslator: "인간 번역가",
      realTime: "실시간 번역",
      bookNow: "지금 예약",
      hourly: "/시간",
      available: "이용 가능",
      unavailable: "이용 불가",
      messageHere: "여기에 메시지를 입력하세요...",
      translate: "번역",
      originalMessage: "원본 메시지",
      translatedMessage: "번역된 메시지",
      aiTranslationNote: "AI 번역은 즉각적인 의료 용어 번역을 제공합니다. 빠른 상담에 적합합니다.",
      startSession: "무료 세션 시작",
      languages: "언어",
      specialization: "전문 분야",
      busy: "바쁨",
      instantAI: "즉시 AI 번역",
      instantAIDesc: "고급 AI로 구동되는 실시간 번역",
      certifiedPro: "인증된 전문가",
      certifiedProDesc: "경험 많은 의료 번역사가 24시간 이용 가능",
      videoInPerson: "화상 및 대면",
      videoInPersonDesc: "가상 또는 현장 번역 서비스 선택",
    },
    Chinese: {
      aiTranslator: "AI 翻译",
      humanTranslator: "人工翻译",
      realTime: "实时翻译",
      bookNow: "立即预订",
      hourly: "/小时",
      available: "可用",
      unavailable: "不可用",
      messageHere: "在此输入您的信息...",
      translate: "翻译",
      originalMessage: "原始信息",
      translatedMessage: "翻译信息",
      aiTranslationNote: "AI翻译提供即时医学术语翻译。非常适合快速咨询。",
      startSession: "开始免费会话",
      languages: "语言",
      specialization: "专业",
      busy: "忙碌",
      instantAI: "即时AI翻译",
      instantAIDesc: "由先进AI驱动的实时翻译",
      certifiedPro: "认证专业人员",
      certifiedProDesc: "经验丰富的医学翻译人员全天候可用",
      videoInPerson: "视频和当面",
      videoInPersonDesc: "选择虚拟或现场翻译服务",
    },
    Vietnamese: {
      aiTranslator: "AI Dịch",
      humanTranslator: "Dịch Viên Con Người",
      realTime: "Dịch Thời Gian Thực",
      bookNow: "Đặt Ngay",
      hourly: "/giờ",
      available: "Có Sẵn",
      unavailable: "Không Có Sẵn",
      messageHere: "Nhập tin nhắn của bạn tại đây...",
      translate: "Dịch",
      originalMessage: "Tin Nhắn Gốc",
      translatedMessage: "Tin Nhắn Đã Dịch",
      aiTranslationNote: "Dịch AI cung cấp bản dịch thuật ngữ y tế tức thì. Hoàn hảo cho các cuộc tư vấn nhanh.",
      startSession: "Bắt Đầu Phiên Miễn Phí",
      languages: "Ngôn Ngữ",
      specialization: "Chuyên Môn",
      busy: "忙碌",
      instantAI: "Dịch AI Tức Thì",
      instantAIDesc: "Dịch thời gian thực được hỗ trợ bởi AI tiên tiến",
      certifiedPro: "Chuyên Gia Được Chứng Nhận",
      certifiedProDesc: "Phiên dịch y tế có kinh nghiệm có sẵn 24/7",
      videoInPerson: "Video & Trực Tiếp",
      videoInPersonDesc: "Chọn dịch vụ dịch thuật ảo hoặc tại chỗ",
    },
    Thai: {
      aiTranslator: "AI แปลภาษา",
      humanTranslator: "นักแปลมนุษย์",
      realTime: "การแปลแบบเรียลไทม์",
      bookNow: "จองเลย",
      hourly: "/ชั่วโมง",
      available: "พร้อมใช้งาน",
      unavailable: "ไม่พร้อมใช้งาน",
      messageHere: "พิมพ์ข้อความของคุณที่นี่...",
      translate: "แปล",
      originalMessage: "ข้อความต้นฉบับ",
      translatedMessage: "ข้อความที่แปลแล้ว",
      aiTranslationNote: "การแปล AI ให้การแปลคำศัพท์ทางการแพทย์ทันที เหมาะสำหรับการปรึกษาอย่างรวดเร็ว",
      startSession: "เริ่มเซสชันฟรี",
      languages: "ภาษา",
      specialization: "ความเชี่ยวชาญ",
      busy: "ไม่ว่าง",
      instantAI: "การแปล AI ทันที",
      instantAIDesc: "การแปลแบบเรียลไทม์ที่ขับเคลื่อนด้วย AI ขั้นสูง",
      certifiedPro: "ผู้เชี่ยวชาญที่ได้รับการรับรอง",
      certifiedProDesc: "นักแปลทางการแพทย์ที่มีประสบการณ์พร้อมให้บริการตลอด 24 ชั่วโมง",
      videoInPerson: "วิดีโอและตัวต่อตัว",
      videoInPersonDesc: "เลือกบริการแปลภาษาแบบเสมือนหรือแบบออนไซต์",
    },
    Uzbek: {
      aiTranslator: "AI Tarjimon",
      humanTranslator: "Inson Tarjimoni",
      realTime: "Real-Time Tarjima",
      bookNow: "Hozir Bron Qilish",
      hourly: "/soat",
      available: "Mavjud",
      unavailable: "Mavjud Emas",
      messageHere: "Xabaringizni shu yerga yozing...",
      translate: "Tarjima Qilish",
      originalMessage: "Asl Xabar",
      translatedMessage: "Tarjima Qilingan Xabar",
      aiTranslationNote:
        "AI tarjimasi tibbiy terminologiyaning tezkor tarjimasini taqdim etadi. Tez konsultatsiyalar uchun juda mos.",
      startSession: "Bepul Sessiyani Boshlash",
      languages: "Tillar",
      specialization: "Mutaxassislik",
      busy: "Band",
      instantAI: "Oniy AI Tarjima",
      instantAIDesc: "Ilg'or AI bilan quvvatlanadigan real vaqtdagi tarjima",
      certifiedPro: "Sertifikatlangan Mutaxassislar",
      certifiedProDesc: "Tajribali tibbiy tarjimonlar 24/7 mavjud",
      videoInPerson: "Video va Shaxsan",
      videoInPersonDesc: "Virtual yoki joyida tarjima xizmatlarini tanlang",
    },
    Nepali: {
      aiTranslator: "AI अनुवादक",
      humanTranslator: "मानव अनुवादक",
      realTime: "वास्तविक समय अनुवाद",
      bookNow: "अहिले बुक गर्नुहोस्",
      hourly: "/घण्टा",
      available: "उपलब्ध",
      unavailable: "अनुपलब्ध",
      messageHere: "यहाँ आफ्नो सन्देश टाइप गर्नुहोस्...",
      translate: "अनुवाद गर्नुहोस्",
      originalMessage: "मूल सन्देश",
      translatedMessage: "अनुवादित सन्देश",
      aiTranslationNote: "AI अनुवादले तत्काल चिकित्सा शब्दावली अनुवाद प्रदान गर्दछ। द्रुत परामर्शका लागि उपयुक्त।",
      startSession: "निःशुल्क सत्र सुरू गर्नुहोस्",
      languages: "भाषाहरू",
      specialization: "विशेषज्ञता",
      busy: "व्यस्त",
      instantAI: "तत्काल AI अनुवाद",
      instantAIDesc: "उन्नत AI द्वारा संचालित वास्तविक समय अनुवाद",
      certifiedPro: "प्रमाणित पेशेवरहरू",
      certifiedProDesc: "अनुभवी चिकित्सा अनुवादकहरू 24/7 उपलब्ध",
      videoInPerson: "भिडियो र व्यक्तिगत रूपमा",
      videoInPersonDesc: "भर्चुअल वा अन-साइट अनुवाद सेवाहरू छान्नुहोस्",
    },
    Indonesian: {
      aiTranslator: "AI Penerjemah",
      humanTranslator: "Penerjemah Manusia",
      realTime: "Terjemahan Real-Time",
      bookNow: "Pesan Sekarang",
      hourly: "/jam",
      available: "Tersedia",
      unavailable: "Tidak Tersedia",
      messageHere: "Ketik pesan Anda di sini...",
      translate: "Terjemahkan",
      originalMessage: "Pesan Asli",
      translatedMessage: "Pesan Diterjemahkan",
      aiTranslationNote:
        "Terjemahan AI memberikan terjemahan terminologi medis instan. Sempurna untuk konsultasi cepat.",
      startSession: "Mulai Sesi Gratis",
      languages: "Bahasa",
      specialization: "Spesialisasi",
      busy: "Sibuk",
      instantAI: "Terjemahan AI Instan",
      instantAIDesc: "Terjemahan real-time yang didukung oleh AI canggih",
      certifiedPro: "Profesional Bersertifikat",
      certifiedProDesc: "Penerjemah medis berpengalaman tersedia 24/7",
      videoInPerson: "Video & Langsung",
      videoInPersonDesc: "Pilih layanan terjemahan virtual atau di tempat",
    },
    Filipino: {
      aiTranslator: "AI Tagasalin",
      humanTranslator: "Taong Tagasalin",
      realTime: "Real-Time na Pagsasalin",
      bookNow: "Mag-book Ngayon",
      hourly: "/oras",
      available: "Available",
      unavailable: "Hindi Available",
      messageHere: "I-type ang iyong mensahe dito...",
      translate: "Isalin",
      originalMessage: "Orihinal na Mensahe",
      translatedMessage: "Naisaling Mensahe",
      aiTranslationNote:
        "Ang AI Translation ay nagbibigay ng instant na pagsasalin ng medikal na termino. Perpekto para sa mabilis na konsultasyon.",
      startSession: "Magsimula ng Libreng Session",
      languages: "Wika",
      specialization: "Dalubhasa",
      busy: "Abala",
      instantAI: "Instant AI Translation",
      instantAIDesc: "Real-time na pagsasalin na pinapatakbo ng advanced AI",
      certifiedPro: "Sertipikadong Propesyonal",
      certifiedProDesc: "Mga may karanasang medikal na tagasalin na available 24/7",
      videoInPerson: "Video at Personal",
      videoInPersonDesc: "Pilih layanan terjemahan virtual o on-site",
    },
    Russian: {
      aiTranslator: "AI Переводчик",
      humanTranslator: "Человеческий Переводчик",
      realTime: "Перевод в Реальном Времени",
      bookNow: "Забронировать Сейчас",
      hourly: "/час",
      available: "Доступен",
      unavailable: "Недоступен",
      messageHere: "Введите ваше сообщение здесь...",
      translate: "Перевести",
      originalMessage: "Исходное Сообщение",
      translatedMessage: "Переведенное Сообщение",
      aiTranslationNote:
        "AI-перевод обеспечивает мгновенный перевод медицинской терминологии. Идеально подходит для быстрых консультаций.",
      startSession: "Начать Бесплатную Сессию",
      languages: "Языки",
      specialization: "Специализация",
      busy: "Занят",
      instantAI: "Мгновенный AI Перевод",
      instantAIDesc: "Перевод в реальном времени на основе передового ИИ",
      certifiedPro: "Сертифицированные Специалисты",
      certifiedProDesc: "Опытные медицинские переводчики доступны 24/7",
      videoInPerson: "Видео и Личная Встреча",
      videoInPersonDesc: "Выберите виртуальные или выездные услуги перевода",
    },
    Japanese: {
      aiTranslator: "AI翻訳",
      humanTranslator: "人間の翻訳者",
      realTime: "リアルタイム翻訳",
      bookNow: "今すぐ予約",
      hourly: "/時間",
      available: "利用可能",
      unavailable: "利用不可",
      messageHere: "ここにメッセージを入力してください...",
      translate: "翻訳",
      originalMessage: "元のメッセージ",
      translatedMessage: "翻訳されたメッセージ",
      aiTranslationNote: "AI翻訳は医学用語の即時翻訳を提供します。迅速な相談に最適です。",
      startSession: "無料セッションを開始",
      languages: "言語",
      specialization: "専門分野",
      busy: "多忙",
      instantAI: "即座のAI翻訳",
      instantAIDesc: "高度なAIによるリアルタイム翻訳",
      certifiedPro: "認定プロフェッショナル",
      certifiedProDesc: "経験豊富な医療翻訳者が24時間対応",
      videoInPerson: "ビデオと対面",
      videoInPersonDesc: "バーチャルまたはオンサイトの翻訳サービスを選択",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.English

  return (
    <div className="w-full">
      <Tabs value={activeTranslatorTab} onValueChange={setActiveTranslatorTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="ai" className="gap-2 text-xs md:text-sm">
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">{t.aiTranslator}</span>
            <span className="sm:hidden">AI</span>
          </TabsTrigger>
          <TabsTrigger value="human" className="gap-2 text-xs md:text-sm">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">{t.humanTranslator}</span>
            <span className="sm:hidden">Human</span>
          </TabsTrigger>
        </TabsList>

        {/* AI Translator Tab */}
        <TabsContent value="ai" className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          {aiTranslator && (
            <Card className="p-6 md:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground">{aiTranslator.name}</h3>
                  <p className="text-muted-foreground">{t.realTime}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-4 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="font-bold text-lg text-foreground">{aiTranslator.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">{aiTranslator.languages.join(", ")}</span>
              </div>

              {/* Translation Box */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t.originalMessage}</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messageHere}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground min-h-20 md:min-h-24 resize-none transition-all duration-300 ease-out"
                  />
                </div>

                <Button
                  onClick={handleTranslate}
                  className="w-full gap-2 h-12 transition-all duration-300 ease-out active:scale-95"
                >
                  <Volume2 className="w-4 h-4" />
                  {t.translate}
                </Button>

                {translatedMessage && (
                  <div className="animate-in slide-in-from-bottom-4 duration-500">
                    <label className="block text-sm font-semibold text-foreground mb-2">{t.translatedMessage}</label>
                    <div className="px-4 py-3 rounded-lg bg-primary/5 border border-primary/20 text-foreground">
                      {translatedMessage}
                    </div>
                  </div>
                )}

                <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20 text-sm text-muted-foreground">
                  {t.aiTranslationNote}
                </div>
              </div>

              <Button size="lg" className="w-full mt-6 h-12 transition-all duration-300 ease-out active:scale-95">
                {t.startSession}
              </Button>
            </Card>
          )}
        </TabsContent>

        {/* Human Translator Tab */}
        <TabsContent value="human" className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {humanTranslators.map((translator, index) => (
              <Card
                key={translator.id}
                className="p-4 md:p-6 flex flex-col hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <img
                      src={translator.image || "/placeholder.svg?height=50&width=50"}
                      alt={translator.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground truncate">{translator.name}</h3>
                      <div className="flex items-center gap-1">
                        <div className="flex text-yellow-400 text-sm">
                          {[...Array(5)].map((_, i) => (
                            <span key={i}>{i < Math.floor(translator.rating) ? "★" : "☆"}</span>
                          ))}
                        </div>
                        <span className="text-xs font-medium text-foreground">{translator.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                      translator.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {translator.available ? t.available : t.busy}
                  </div>
                </div>

                {/* Languages */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-muted-foreground mb-2">{t.languages}</p>
                  <div className="flex flex-wrap gap-2">
                    {translator.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Rate */}
                {translator.rate && (
                  <div className="mb-4">
                    <p className="text-lg md:text-xl font-bold text-primary">
                      ₩{translator.rate.toLocaleString()}
                      <span className="text-sm">{t.hourly}</span>
                    </p>
                  </div>
                )}

                {/* Book Button */}
                <Button
                  disabled={!translator.available}
                  className="w-full gap-2 mt-auto transition-all duration-300 ease-out active:scale-95 text-xs md:text-sm"
                  variant={translator.available ? "default" : "outline"}
                >
                  <Clock className="w-4 h-4" />
                  {t.bookNow}
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Features Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-12">
        <Card className="p-6 text-center hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out">
          <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">{t.instantAI}</h3>
          <p className="text-xs md:text-sm text-muted-foreground">{t.instantAIDesc}</p>
        </Card>
        <Card className="p-6 text-center hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out">
          <Award className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">{t.certifiedPro}</h3>
          <p className="text-xs md:text-sm text-muted-foreground">{t.certifiedProDesc}</p>
        </Card>
        <Card className="p-6 text-center hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out">
          <Users className="w-12 h-12 text-secondary mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">{t.videoInPerson}</h3>
          <p className="text-xs md:text-sm text-muted-foreground">{t.videoInPersonDesc}</p>
        </Card>
      </div>
    </div>
  )
}
