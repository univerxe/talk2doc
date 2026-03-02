"use client"

import { useState } from "react"
import { Pill, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { dummyPrescriptions } from "@/lib/medical-data"

interface PrescriptionsProps {
  language: string
}

export default function Prescriptions({ language }: PrescriptionsProps) {
  const [takenToday, setTakenToday] = useState<string[]>([])

  const translations = {
    English: {
      title: "My Prescriptions",
      noPrescriptions: "No active prescriptions",
      medication: "Medication",
      dosage: "Dosage",
      frequency: "Frequency",
      duration: "Duration",
      prescribedBy: "Prescribed By",
      reminderTimes: "Reminder Times",
      refills: "Refills",
      takeMedication: "Mark as Taken",
      active: "Active",
      expired: "Expired",
      takenToday: "Taken Today",
      notTaken: "Not Taken",
      empty: "No prescriptions at the moment",
      takePill: "Take Medicine",
    },
    Korean: {
      title: "내 처방약",
      noPrescriptions: "활성 처방약이 없습니다",
      medication: "약",
      dosage: "용량",
      frequency: "복용 빈도",
      duration: "기간",
      prescribedBy: "처방한 의사",
      reminderTimes: "복약 시간",
      refills: "리필",
      takeMedication: "복용함으로 표시",
      active: "활성",
      expired: "만료됨",
      takenToday: "오늘 복용함",
      notTaken: "복용하지 않음",
      empty: "현재 처방약이 없습니다",
      takePill: "약 복용",
    },
    Chinese: {
      title: "我的处方",
      noPrescriptions: "没有活跃的处方",
      medication: "药物",
      dosage: "剂量",
      frequency: "频率",
      duration: "持续时间",
      prescribedBy: "处方医生",
      reminderTimes: "提醒时间",
      refills: "补充",
      takeMedication: "标记为已服用",
      active: "活跃",
      expired: "已过期",
      takenToday: "今天已服用",
      notTaken: "未服用",
      empty: "目前没有处方",
      takePill: "服药",
    },
    Vietnamese: {
      title: "Đơn Thuốc Của Tôi",
      noPrescriptions: "Không có đơn thuốc nào",
      medication: "Thuốc",
      dosage: "Liều Lượng",
      frequency: "Tần Suất",
      duration: "Khoảng Thời Gian",
      prescribedBy: "Kê Đơn Bởi",
      reminderTimes: "Giờ Nhắc Nhở",
      refills: "Làm Mới",
      takeMedication: "Đánh Dấu Đã Uống",
      active: "Hoạt Động",
      expired: "Hết Hạn",
      takenToday: "Đã Uống Hôm Nay",
      notTaken: "Chưa Uống",
      empty: "Hiện không có đơn thuốc",
      takePill: "Uống Thuốc",
    },
    Thai: {
      title: "ใบสั่งยาของฉัน",
      noPrescriptions: "ไม่มีใบสั่งยาที่ใช้งาน",
      medication: "ยา",
      dosage: "ปริมาณ",
      frequency: "ความถี่",
      duration: "ระยะเวลา",
      prescribedBy: "สั่งโดย",
      reminderTimes: "เวลาเตือนความจำ",
      refills: "เติมใหม่",
      takeMedication: "ทำเครื่องหมายว่าได้รับประทาน",
      active: "ใช้งาน",
      expired: "หมดอายุ",
      takenToday: "ได้รับประทานวันนี้",
      notTaken: "ยังไม่ได้รับประทาน",
      empty: "ไม่มีใบสั่งยาในขณะนี้",
      takePill: "รับประทานยา",
    },
    Uzbek: {
      title: "Mening Retseptim",
      noPrescriptions: "Faol retseptlar yo'q",
      medication: "Dorilar",
      dosage: "Dozasi",
      frequency: "Chastotasi",
      duration: "Davomiyligi",
      prescribedBy: "Tavsiya Qilgan",
      reminderTimes: "Eslatma Vaqtlari",
      refills: "Qayta To'ldirish",
      takeMedication: "Qabul Qilindi Deb Belgilash",
      active: "Faol",
      expired: "Amal Qilish Muddati Tugagan",
      takenToday: "Bugun Qabul Qildi",
      notTaken: "Qabul Qilinmadi",
      empty: "Hozirda retseptlar yo'q",
      takePill: "Dori Qabul Qiling",
    },
    Nepali: {
      title: "मेरो औषध",
      noPrescriptions: "सक्रिय औषध नेई",
      medication: "औषध",
      dosage: "खुराक",
      frequency: "आवृत्ति",
      duration: "अवधि",
      prescribedBy: "द्वारा निर्धारित",
      reminderTimes: "अनुस्मारक समय",
      refills: "पुनः भरन",
      takeMedication: "लिएको को रूप मा चिन्ह लगाउनुहोस्",
      active: "सक्रिय",
      expired: "समाप्त भएको",
      takenToday: "आज लिएको",
      notTaken: "लिएको छैन",
      empty: "वर्तमानमा कोई औषध छैन",
      takePill: "औषध लिनुहोस्",
    },
    Indonesian: {
      title: "Resep Saya",
      noPrescriptions: "Tidak ada resep aktif",
      medication: "Obat",
      dosage: "Dosis",
      frequency: "Frekuensi",
      duration: "Durasi",
      prescribedBy: "Diresepkan Oleh",
      reminderTimes: "Waktu Pengingat",
      refills: "Isi Ulang",
      takeMedication: "Tandai Sudah Diminum",
      active: "Aktif",
      expired: "Kadaluarsa",
      takenToday: "Sudah Diminum Hari Ini",
      notTaken: "Belum Diminum",
      empty: "Tidak ada resep saat ini",
      takePill: "Minum Obat",
    },
    Filipino: {
      title: "Aking Mga Reseta",
      noPrescriptions: "Walang aktibong reseta",
      medication: "Gamot",
      dosage: "Dosis",
      frequency: "Frequency",
      duration: "Tagal",
      prescribedBy: "Inreseta Ng",
      reminderTimes: "Oras ng Paalala",
      refills: "Muling Puno",
      takeMedication: "Markahan bilang Inumin",
      active: "Aktibo",
      expired: "Nag-expire",
      takenToday: "Inumin Ngayong Araw",
      notTaken: "Hindi Inumin",
      empty: "Walang reseta sa kasalukuyan",
      takePill: "Umiinom ng Gamot",
    },
    Russian: {
      title: "Мои Рецепты",
      noPrescriptions: "Нет активных рецептов",
      medication: "Лекарство",
      dosage: "Дозировка",
      frequency: "Частота",
      duration: "Продолжительность",
      prescribedBy: "Назначено",
      reminderTimes: "Время Напоминания",
      refills: "Пополнения",
      takeMedication: "Отметить как Принято",
      active: "Активно",
      expired: "Истекло",
      takenToday: "Принято Сегодня",
      notTaken: "Не Принято",
      empty: "Нет рецептов на данный момент",
      takePill: "Примите Лекарство",
    },
    Japanese: {
      title: "私の処方箋",
      noPrescriptions: "有効な処方箋がありません",
      medication: "薬",
      dosage: "用量",
      frequency: "頻度",
      duration: "期間",
      prescribedBy: "処方医",
      reminderTimes: "リマインダー時間",
      refills: "リフィル",
      takeMedication: "服用済みとしてマーク",
      active: "有効",
      expired: "期限切れ",
      takenToday: "本日服用済み",
      notTaken: "未服用",
      empty: "現在処方箋がありません",
      takePill: "薬を飲む",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.English

  const isExpired = (endDate: string) => new Date(endDate) < new Date()
  const isToday = (date: string) => date === new Date().toISOString().split("T")[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Pill className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
      </div>

      {dummyPrescriptions.length === 0 ? (
        <Card className="p-8 text-center">
          <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-muted-foreground">{t.noPrescriptions}</p>
          <p className="text-sm text-muted-foreground mt-2">{t.empty}</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {dummyPrescriptions.map((prescription) => {
            const expired = isExpired(prescription.endDate)
            const taken = takenToday.includes(prescription.id)

            return (
              <Card key={prescription.id} className={`p-6 transition-all duration-300 ${expired ? "opacity-60" : ""}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{prescription.medicationName}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.prescribedBy}: {prescription.prescribedBy}
                    </p>
                  </div>
                  <Badge variant={expired ? "destructive" : "default"}>{expired ? t.expired : t.active}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">{t.dosage}</p>
                    <p className="font-semibold text-foreground">{prescription.dosage}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t.frequency}</p>
                    <p className="font-semibold text-foreground">{prescription.frequency}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t.duration}</p>
                    <p className="font-semibold text-foreground">{prescription.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t.refills}</p>
                    <p className="font-semibold text-foreground">
                      {prescription.refillsRemaining}/{prescription.refillCount} {t.refills}
                    </p>
                  </div>
                </div>

                <div className="mb-4 p-3 bg-blue-50 rounded-lg flex items-start gap-2">
                  <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.reminderTimes}</p>
                    <p className="font-semibold text-foreground">{prescription.reminderTimes.join(", ")}</p>
                  </div>
                </div>

                {!expired && (
                  <Button
                    onClick={() => {
                      if (taken) {
                        setTakenToday(takenToday.filter((id) => id !== prescription.id))
                      } else {
                        setTakenToday([...takenToday, prescription.id])
                      }
                    }}
                    variant={taken ? "default" : "outline"}
                    className="w-full gap-2 transition-all duration-300"
                  >
                    <Pill className="w-4 h-4" />
                    {taken ? t.takenToday : t.takePill}
                  </Button>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
