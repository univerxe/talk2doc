"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { MessageCircle, X, Send, Settings2, MapPin, Navigation, Phone, Star } from "lucide-react"
import type { Hospital } from "@/lib/data"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  hospitals?: Hospital[]
  timestamp: Date
}

interface ChatbotProps {
  language: string
}

const translations = {
  "🇬🇧 English": {
    greeting:
      "Hi! I'm your healthcare assistant. Tell me about your symptoms or what kind of medical care you need, and I'll recommend the best hospitals for you.",
    placeholder: "Describe your symptoms or needs...",
    send: "Send",
    foundHospitals: "I found these hospitals that can help:",
    specialties: "Specialties",
    languages: "Languages",
    distance: "away",
    error: "I’m having trouble reaching our assistant right now. Please try again in a moment.",
    distanceUnavailable: "Distance unavailable",
    addressUnavailable: "Address unavailable",
    noResults: "I couldn't find specific hospitals for that. Could you describe your symptoms differently?",
    viewAll: "View All Hospitals",
    adjustSize: "Adjust size",
    widthLabel: "Width",
    heightLabel: "Height",
    resetSize: "Reset size",
    sizeInstructions: "Drag the sliders to resize the assistant window. Changes save automatically.",
    call: "Call",
    viewDetails: "View Details",
    showOnMap: "Show on Map",
    book: "Book",
  },
  "🇰🇷 Korean": {
    greeting:
      "안녕하세요! 저는 의료 도우미입니다. 증상이나 필요한 의료 서비스를 알려주시면 최적의 병원을 추천해 드리겠습니다.",
    placeholder: "증상이나 필요사항을 설명해주세요...",
    send: "전송",
    foundHospitals: "도움이 될 수 있는 병원을 찾았습니다:",
    specialties: "전문 분야",
    languages: "사용 언어",
    distance: "거리",
    error: "현재 도우미에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.",
    distanceUnavailable: "거리 정보 없음",
    addressUnavailable: "주소 정보 없음",
    noResults: "해당 증상에 대한 병원을 찾지 못했습니다. 다른 방식으로 설명해 주시겠어요?",
    viewAll: "모든 병원 보기",
    adjustSize: "크기 조절",
    widthLabel: "가로",
    heightLabel: "세로",
    resetSize: "초기 크기로",
    sizeInstructions: "슬라이더를 움직여 창 크기를 조절하세요. 변경 사항은 자동으로 저장됩니다.",
    call: "전화",
    viewDetails: "자세히 보기",
    showOnMap: "지도 보기",
    book: "예약하기",
  },
  "🇨🇳 Chinese": {
    greeting: "您好！我是您的医疗助手。告诉我您的症状或需要什么样的医疗护理，我会为您推荐最好的医院。",
    placeholder: "描述您的症状或需求...",
    send: "发送",
    foundHospitals: "我找到了这些可以帮助您的医院：",
    specialties: "专科",
    languages: "语言",
    distance: "距离",
    error: "目前无法连接到助手，请稍后再试。",
    distanceUnavailable: "距离不可用",
    addressUnavailable: "地址不可用",
    noResults: "找不到相关医院。您能换个方式描述症状吗？",
    viewAll: "查看所有医院",
    adjustSize: "调整大小",
    widthLabel: "宽度",
    heightLabel: "高度",
    resetSize: "重置尺寸",
    sizeInstructions: "拖动滑块调整助手窗口大小。更改会自动保存。",
    call: "致电",
    viewDetails: "查看详情",
    showOnMap: "查看地图",
    book: "预约",
  },
  "🇻🇳 Vietnamese": {
    greeting:
      "Xin chào! Tôi là trợ lý y tế của bạn. Hãy cho tôi biết về các triệu chứng hoặc loại chăm sóc y tế bạn cần, tôi sẽ giới thiệu bệnh viện tốt nhất cho bạn.",
    placeholder: "Mô tả triệu chứng hoặc nhu cầu của bạn...",
    send: "Gửi",
    foundHospitals: "Tôi đã tìm thấy những bệnh viện có thể giúp bạn:",
    specialties: "Chuyên khoa",
    languages: "Ngôn ngữ",
    distance: "xa",
    error: "Hiện không thể kết nối với trợ lý. Vui lòng thử lại sau.",
    distanceUnavailable: "Khoảng cách không có",
    addressUnavailable: "Địa chỉ không có",
    noResults: "Tôi không thể tìm thấy bệnh viện cụ thể cho điều đó. Bạn có thể mô tả triệu chứng khác không?",
    viewAll: "Xem tất cả bệnh viện",
    adjustSize: "Điều chỉnh kích thước",
    widthLabel: "Chiều rộng",
    heightLabel: "Chiều cao",
    resetSize: "Đặt lại kích thước",
    sizeInstructions: "Kéo thanh trượt để thay đổi kích thước cửa sổ. Thay đổi sẽ được lưu tự động.",
    call: "Gọi",
    viewDetails: "Xem Chi Tiết",
    showOnMap: "Xem Bản Đồ",
    book: "Đặt lịch",
  },
  "🇹🇭 Thai": {
    greeting:
      "สวัสดี! ฉันเป็นผู้ช่วยด้านสุขภาพของคุณ บอกฉันเกี่ยวกับอาการหรือการดูแลทางการแพทย์ที่คุณต้องการ แล้วฉันจะแนะนำโรงพยาบาลที่ดีที่สุดให้คุณ",
    placeholder: "อธิบายอาการหรือความต้องการของคุณ...",
    send: "ส่ง",
    foundHospitals: "ฉันพบโรงพยาบาลเหล่านี้ที่สามารถช่วยคุณได้:",
    specialties: "ความเชี่ยวชาญ",
    languages: "ภาษา",
    distance: "ห่างออกไป",
    error: "ขณะนี้ไม่สามารถเชื่อมต่อกับผู้ช่วยได้ โปรดลองอีกครั้งในภายหลัง",
    distanceUnavailable: "ไม่มีข้อมูลระยะทาง",
    addressUnavailable: "ไม่มีข้อมูลที่อยู่",
    noResults: "ฉันไม่พบโรงพยาบาลที่เฉพาะเจาะจง คุณสามารถอธิบายอาการของคุณในแบบอื่นได้หรือไม่?",
    viewAll: "ดูโรงพยาบาลทั้งหมด",
    adjustSize: "ปรับขนาด",
    widthLabel: "ความกว้าง",
    heightLabel: "ความสูง",
    resetSize: "รีเซ็ตขนาด",
    sizeInstructions: "ลากแถบเลื่อนเพื่อเปลี่ยนขนาดหน้าต่าง ผู้ช่วยจะบันทึกอัตโนมัติ",
    call: "โทร",
    viewDetails: "ดูรายละเอียด",
    showOnMap: "แสดงบนแผนที่",
    book: "จอง",
  },
  "🇺🇿 Uzbek": {
    greeting:
      "Salom! Men sizning tibbiy yordamchingizman. Alomatlari yoki qanday tibbiy yordam kerakligini aytib bering, men siz uchun eng yaxshi shifoxonalarni tavsiya qilaman.",
    placeholder: "Alomatlari yoki ehtiyojlaringizni tasvirlab bering...",
    send: "Jo'natish",
    foundHospitals: "Men sizga yordam beradigan ushbu shifoxonalarni topdim:",
    specialties: "Mutaxassisliklar",
    languages: "Tillar",
    distance: "uzoqlik",
    error: "Hozir yordamchiga ulanib bo'lmadi. Iltimos, birozdan keyin yana urinib ko'ring.",
    distanceUnavailable: "Masofa mavjud emas",
    addressUnavailable: "Manzil mavjud emas",
    noResults: "Men buning uchun aniq shifoxonalarni topa olmadim. Alomatlari boshqacha tasvirlab bera olasizmi?",
    viewAll: "Barcha shifoxonalarni ko'rish",
    adjustSize: "O‘lchamni sozlash",
    widthLabel: "Kenglik",
    heightLabel: "Balandlik",
    resetSize: "O‘lchamni tiklash",
    sizeInstructions: "Slayderlarni siljitib oynaning o‘lchamini sozlang. O‘zgarishlar avtomatik saqlanadi.",
    call: "Qo'ng'iroq qilish",
    viewDetails: "Batafsil",
    showOnMap: "Xaritada ko‘rsatish",
    book: "Band qilish",
  },
  "🇳🇵 Nepali": {
    greeting:
      "नमस्ते! म तपाईंको स्वास्थ्य सहायक हुँ। मलाई तपाईंको लक्षण वा आवश्यक चिकित्सा हेरचाहको बारेमा बताउनुहोस्, र म तपाईंको लागि उत्तम अस्पतालहरू सिफारिस गर्नेछु।",
    placeholder: "आफ्नो लक्षण वा आवश्यकता वर्णन गर्नुहोस्...",
    send: "पठाउनुहोस्",
    foundHospitals: "मैले तपाईंलाई मद्दत गर्न सक्ने यी अस्पतालहरू फेला पारे:",
    specialties: "विशेषज्ञता",
    languages: "भाषाहरू",
    distance: "टाढा",
    error: "हाम्रा सहायकसँग जडान हुन सकेन। कृपया केही समयपछि फेरि प्रयास गर्नुहोस्।",
    distanceUnavailable: "दूरी उपलब्ध छैन",
    addressUnavailable: "ठेगाना उपलब्ध छैन",
    noResults: "मैले त्यसका लागि विशेष अस्पतालहरू फेला पार्न सकिन। के तपाईं आफ्नो लक्षण फरक तरिकाले वर्णन गर्न सक्नुहुन्छ?",
    viewAll: "सबै अस्पतालहरू हेर्नुहोस्",
    adjustSize: "आकार समायोजन",
    widthLabel: "चौडाइ",
    heightLabel: "उचाइ",
    resetSize: "आकार रिसेट",
    sizeInstructions: "स्लाइडरलाई सारेर साइज मिलाउनुहोस्। परिवर्तनहरू स्वचालित रूपमा सुरक्षित हुन्छन्।",
    call: "कल गर्नुहोस्",
    viewDetails: "विवरण हेर्नुहोस्",
    showOnMap: "नक्शामा देखाउनुहोस्",
    book: "बुक गर्नुहोस्",
  },
  "🇮🇩 Indonesian": {
    greeting:
      "Hai! Saya asisten kesehatan Anda. Ceritakan tentang gejala atau jenis perawatan medis yang Anda butuhkan, dan saya akan merekomendasikan rumah sakit terbaik untuk Anda.",
    placeholder: "Jelaskan gejala atau kebutuhan Anda...",
    send: "Kirim",
    foundHospitals: "Saya menemukan rumah sakit ini yang dapat membantu:",
    specialties: "Spesialisasi",
    languages: "Bahasa",
    distance: "jauhnya",
    error: "Saya tidak dapat terhubung ke asisten saat ini. Silakan coba lagi nanti.",
    distanceUnavailable: "Jarak tidak tersedia",
    addressUnavailable: "Alamat tidak tersedia",
    noResults:
      "Saya tidak dapat menemukan rumah sakit spesifik untuk itu. Bisakah Anda menjelaskan gejala Anda dengan cara yang berbeda?",
    viewAll: "Lihat Semua Rumah Sakit",
    adjustSize: "Sesuaikan ukuran",
    widthLabel: "Lebar",
    heightLabel: "Tinggi",
    resetSize: "Atur ulang ukuran",
    sizeInstructions: "Geser slider untuk mengubah ukuran jendela. Perubahan akan tersimpan otomatis.",
    call: "Telepon",
    viewDetails: "Lihat Detail",
    showOnMap: "Tampilkan Peta",
    book: "Pesan",
  },
  "🇵🇭 Filipino": {
    greeting:
      "Kumusta! Ako ang iyong healthcare assistant. Sabihin sa akin ang tungkol sa iyong mga sintomas o kung anong uri ng medical care ang kailangan mo, at irerekomenda ko ang pinakamahusay na mga ospital para sa iyo.",
    placeholder: "Ilarawan ang iyong mga sintomas o pangangailangan...",
    send: "Ipadala",
    foundHospitals: "Nahanap ko ang mga ospital na ito na makakatulong:",
    specialties: "Mga Espesyalidad",
    languages: "Mga Wika",
    distance: "layo",
    error: "Hindi makakonekta sa assistant ngayon. Pakisubukang muli mamaya.",
    distanceUnavailable: "Walang impormasyon sa distansya",
    addressUnavailable: "Walang impormasyon sa address",
    noResults:
      "Hindi ko mahanap ang mga partikular na ospital para diyan. Maaari mo bang ilarawan ang iyong mga sintomas nang iba?",
    viewAll: "Tingnan ang Lahat ng Ospital",
    adjustSize: "Ayusin ang laki",
    widthLabel: "Lapad",
    heightLabel: "Taas",
    resetSize: "I-reset ang laki",
    sizeInstructions: "I-drag ang mga slider para baguhin ang laki ng window. Awtomatikong masi-save ang pagbabago.",
    call: "Tumawag",
    viewDetails: "Tingnan ang Detalye",
    showOnMap: "Ipakita sa Mapa",
    book: "Mag-book",
  },
  "🇷🇺 Russian": {
    greeting:
      "Привет! Я ваш медицинский помощник. Расскажите мне о ваших симптомах или о том, какая медицинская помощь вам нужна, и я порекомендую лучшие больницы для вас.",
    placeholder: "Опишите ваши симптомы или потребности...",
    send: "Отправить",
    foundHospitals: "Я нашел эти больницы, которые могут помочь:",
    specialties: "Специальности",
    languages: "Языки",
    distance: "расстояние",
    error: "Сейчас не удаётся связаться с ассистентом. Попробуйте ещё раз позже.",
    distanceUnavailable: "Расстояние недоступно",
    addressUnavailable: "Адрес недоступен",
    noResults: "Я не смог найти конкретные больницы для этого. Можете ли вы описать свои симптомы по-другому?",
    viewAll: "Посмотреть все больницы",
    adjustSize: "Настроить размер",
    widthLabel: "Ширина",
    heightLabel: "Высота",
    resetSize: "Сбросить размер",
    sizeInstructions: "Перемещайте ползунки, чтобы изменить размер окна. Изменения сохраняются автоматически.",
    call: "Позвонить",
    viewDetails: "Подробнее",
    showOnMap: "Показать на карте",
    book: "Записаться",
  },
  "🇯🇵 Japanese": {
    greeting:
      "こんにちは！私はあなたの医療アシスタントです。症状や必要な医療について教えていただければ、最適な病院をお勧めします。",
    placeholder: "症状やニーズを説明してください...",
    send: "送信",
    foundHospitals: "お役に立てそうな病院が見つかりました：",
    specialties: "専門分野",
    languages: "言語",
    distance: "距離",
    error: "現在アシスタントに接続できません。しばらくしてから再試行してください。",
    distanceUnavailable: "距離情報なし",
    addressUnavailable: "住所情報なし",
    noResults: "その症状に合う病院が見つかりませんでした。別の方法で症状を説明していただけますか？",
    viewAll: "すべての病院を見る",
    adjustSize: "サイズ調整",
    widthLabel: "幅",
    heightLabel: "高さ",
    resetSize: "サイズをリセット",
    sizeInstructions: "スライダーを動かしてウィンドウのサイズを変更します。変更は自動的に保存されます。",
    call: "電話",
    viewDetails: "詳細を見る",
    showOnMap: "地図で表示",
    book: "予約する",
  },
}

const DEFAULT_WIDTH = 384
const DEFAULT_HEIGHT = 670
const MIN_WIDTH = 320
const MAX_WIDTH = 560
const MIN_HEIGHT = 420
const MAX_HEIGHT = 720

export function Chatbot({ language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [chatWidth, setChatWidth] = useState(DEFAULT_WIDTH)
  const [chatHeight, setChatHeight] = useState(DEFAULT_HEIGHT)

  const t = translations[language as keyof typeof translations] || translations["🇬🇧 English"]
  const handleWidthChange = (value: number[]) => {
    setChatWidth(value[0])
  }

  const handleHeightChange = (value: number[]) => {
    setChatHeight(value[0])
  }

  const resetSize = () => {
    setChatWidth(DEFAULT_WIDTH)
    setChatHeight(DEFAULT_HEIGHT)
  }


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Send greeting when chatbot opens for the first time
      setMessages([
        {
          id: "1",
          text: t.greeting,
          sender: "bot",
          timestamp: new Date(),
        },
      ])
    }
  }, [isOpen, messages.length, t.greeting])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    ;(async () => {
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: input,
            language,
          }),
        })

        if (!response.ok) {
          throw new Error(await response.text())
        }

        const data: { reply: string; hospitals?: Hospital[] } = await response.json()

        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.reply || t.noResults,
          sender: "bot",
          hospitals: data.hospitals && data.hospitals.length > 0 ? data.hospitals : undefined,
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, botMessage])
      } catch (error) {
        console.error("Failed to reach chat assistant", error)
        const errorMessage: Message = {
          id: (Date.now() + 2).toString(),
          text: t.error,
          sender: "bot",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, errorMessage])
      } finally {
        setIsTyping(false)
      }
    })()
  }

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-10 right-24 z-50 flex items-end gap-3">
        {!isOpen && (
          <div className="glass-panel rounded-2xl px-4 py-3 text-xs font-medium text-[#0b1f41] shadow-lg animate-[soft-glow_3s_ease-in-out_infinite]">
            I’ll find the right hospital for you.
          </div>
        )}
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-[5.25rem] w-[5.25rem] items-center justify-center rounded-full bg-gradient-to-br from-[#007aff] to-[#2bb3f3] shadow-[0_24px_55px_rgba(0,122,255,0.45)] transition-all duration-300 hover:shadow-[0_32px_72px_rgba(0,122,255,0.55)] hover:-translate-y-1.5 btn-glass"
          size="icon"
        >
          {isOpen ? (
            <X className="h-8 w-8 text-white" />
          ) : (
            <Image src="/bot.png" alt="Talk2Doc assistant" width={64} height={64} className="drop-shadow-lg" priority />
          )}
        </Button>
      </div>

      {/* Chat window */}
      {isOpen && (
        <Card
          className="fixed bottom-24 right-6 flex flex-col shadow-2xl z-50 animate-in slide-in-from-bottom-4 duration-300"
          style={{ width: `${chatWidth}px`, height: `${chatHeight}px` }}
        >
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 rounded-t-lg flex items-center gap-3">
            <div className="flex items-center gap-3 flex-1">
              <div className="relative h-14 w-14">
                <Image src="/bot.png" alt="Talk2Doc assistant icon" fill className="object-contain drop-shadow-lg" priority />
              </div>
              <div>
                <h3 className="font-semibold">Talk2Doc Assistant</h3>
                <p className="text-xs opacity-90">Online</p>
              </div>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:bg-white/10">
                  <Settings2 className="h-4 w-4" />
                  <span className="sr-only">{t.adjustSize}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-64 space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">{t.adjustSize}</p>
                  <p className="text-xs text-muted-foreground">{t.sizeInstructions}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{t.widthLabel}</span>
                    <span>{Math.round(chatWidth)}px</span>
                  </div>
                  <Slider value={[chatWidth]} min={MIN_WIDTH} max={MAX_WIDTH} step={10} onValueChange={handleWidthChange} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{t.heightLabel}</span>
                    <span>{Math.round(chatHeight)}px</span>
                  </div>
                  <Slider
                    value={[chatHeight]}
                    min={MIN_HEIGHT}
                    max={MAX_HEIGHT}
                    step={10}
                    onValueChange={handleHeightChange}
                  />
                </div>
                <Separator />
                <Button variant="outline" size="sm" className="w-full" onClick={resetSize}>
                  {t.resetSize}
                </Button>
              </PopoverContent>
            </Popover>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-background border"
                  }`}
                >
                  <ReactMarkdown
                    className="markdown-content text-sm leading-relaxed text-pretty"
                    remarkPlugins={[remarkGfm]}
                  >
                    {message.text}
                  </ReactMarkdown>

                  {/* Hospital recommendations */}
                  {message.hospitals && message.hospitals.length > 0 && (
                    <div className="mt-3 space-y-3">
                      {message.hospitals.map((hospital) => {
                        const mapHref = hospital.address
                          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospital.address)}`
                          : undefined
                        return (
                          <div
                            key={hospital.id}
                            className="rounded-2xl border border-white/40 bg-white/85 px-3 py-3 shadow-[0_12px_25px_rgba(15,118,230,0.12)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,118,230,0.2)]"
                          >
                            <Link href={`/hospitals/${hospital.id}`} className="block">
                              <div className="flex items-start justify-between gap-3">
                                <h4 className="text-sm font-semibold text-[#0b1f41]">{hospital.name}</h4>
                                <div className="flex items-center gap-1 text-xs font-semibold text-[#0b1f41]">
                                  <Star className="h-4 w-4 fill-[#facc15] text-[#facc15]" />
                                  {hospital.rating.toFixed(1)}
                                </div>
                              </div>
                              <p className="mt-2 text-xs text-[#345074]">
                                <strong>{t.languages}</strong>: {hospital.languages.join(", ") || "-"}
                              </p>
                              <p className="mt-1 text-xs text-[#587093]">
                                <MapPin className="mr-1 inline h-3.5 w-3.5 text-[#0ea5e9]" />
                                {hospital.address || t.addressUnavailable}
                              </p>
                              <p className="mt-1 text-[11px] text-[#94a3b8]">
                                {hospital.distance !== null
                                  ? `${hospital.distance.toFixed(1)} km ${t.distance}`
                                  : t.distanceUnavailable}
                              </p>
                            </Link>

                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              {hospital.phone && (
                                <a
                                  href={`tel:${hospital.phone}`}
                                  className="inline-flex items-center gap-1 rounded-full bg-[#007aff]/10 px-3 py-1 font-medium text-[#0b1f41] hover:bg-[#007aff]/20"
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                  {t.call}
                                </a>
                              )}
                              <Link
                                href={`/hospitals/${hospital.id}`}
                                className="inline-flex items-center gap-1 rounded-full bg-[#2bb3f3]/10 px-3 py-1 font-medium text-[#0b1f41] hover:bg-[#2bb3f3]/20"
                              >
                                <Navigation className="h-3.5 w-3.5" />
                                {t.viewDetails}
                              </Link>
                              <Link
                                href={`/hospitals/${hospital.id}#booking`}
                                className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#007aff]/90 to-[#2bb3f3]/90 px-3 py-1 font-medium text-white hover:shadow-[0_18px_36px_rgba(0,122,255,0.35)]"
                              >
                                {t.book}
                              </Link>
                              {mapHref && (
                                <a
                                  href={mapHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-[#0ea5e9]/10 px-3 py-1 font-medium text-[#0b1f41] hover:bg-[#0ea5e9]/20"
                                >
                                  <MapPin className="h-3.5 w-3.5" />
                                  {t.showOnMap}
                                </a>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-background border rounded-lg p-3">
                  <div className="flex space-x-2">
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t bg-background">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder={t.placeholder}
                className="flex-1"
              />
              <Button onClick={handleSend} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}
