"use client"
import { Calendar, User, Stethoscope, FileText } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { dummyMedicalVisits } from "@/lib/medical-data"

interface MedicalHistoryProps {
  language: string
}

export default function MedicalHistory({ language }: MedicalHistoryProps) {
  const translations = {
    English: {
      title: "Medical History",
      noHistory: "No medical visits recorded yet",
      visitDate: "Visit Date",
      hospital: "Hospital",
      doctor: "Doctor",
      diagnosis: "Diagnosis",
      symptoms: "Symptoms",
      notes: "Notes",
      empty: "Start by visiting a hospital to build your medical history",
    },
    Korean: {
      title: "의료 기록",
      noHistory: "기록된 의료 방문이 없습니다",
      visitDate: "방문 날짜",
      hospital: "병원",
      doctor: "의사",
      diagnosis: "진단",
      symptoms: "증상",
      notes: "메모",
      empty: "병원을 방문하여 의료 기록을 시작하세요",
    },
    Chinese: {
      title: "医疗历史",
      noHistory: "尚未记录医疗访问",
      visitDate: "访问日期",
      hospital: "医院",
      doctor: "医生",
      diagnosis: "诊断",
      symptoms: "症状",
      notes: "注释",
      empty: "通过拜访医院来开始构建您的医疗历史",
    },
    Vietnamese: {
      title: "Lịch Sử Y Tế",
      noHistory: "Chưa ghi lại lần khám bệnh nào",
      visitDate: "Ngày Khám",
      hospital: "Bệnh Viện",
      doctor: "Bác Sĩ",
      diagnosis: "Chẩn Đoán",
      symptoms: "Triệu Chứng",
      notes: "Ghi Chú",
      empty: "Hãy bắt đầu bằng cách đi khám tại bệnh viện",
    },
    Thai: {
      title: "ประวัติการรักษา",
      noHistory: "ไม่มีการบันทึกการเข้ารับการรักษา",
      visitDate: "วันที่เข้ารับการรักษา",
      hospital: "โรงพยาบาล",
      doctor: "แพทย์",
      diagnosis: "การวินิจฉัย",
      symptoms: "อาการ",
      notes: "หมายเหตุ",
      empty: "เริ่มต้นโดยไปเข้ารับการรักษาที่โรงพยาบาล",
    },
    Uzbek: {
      title: "Tibbiy Tarix",
      noHistory: "Tibbiy ko'riklar qayd etilmagan",
      visitDate: "Ko'rish Sanasi",
      hospital: "Shifoxona",
      doctor: "Shifokor",
      diagnosis: "Tashxis",
      symptoms: "Belgilar",
      notes: "Eslatmalar",
      empty: "Shifoxonaga borib, tibbiy tarixingizni boshlang",
    },
    Nepali: {
      title: "चिकित्सा इतिहास",
      noHistory: "कोई चिकित्सा भ्रमण रेकर्ड गरिएको छैन",
      visitDate: "भ्रमण मिति",
      hospital: "अस्पताल",
      doctor: "डाक्टर",
      diagnosis: "निदान",
      symptoms: "लक्षण",
      notes: "नोटहरू",
      empty: "अस्पताल भ्रमण गरी आफनो चिकित्सा इतिहास सुरु गर्नुहोस्",
    },
    Indonesian: {
      title: "Riwayat Medis",
      noHistory: "Belum ada catatan kunjungan medis",
      visitDate: "Tanggal Kunjungan",
      hospital: "Rumah Sakit",
      doctor: "Dokter",
      diagnosis: "Diagnosis",
      symptoms: "Gejala",
      notes: "Catatan",
      empty: "Mulai dengan mengunjungi rumah sakit untuk membangun riwayat medis Anda",
    },
    Filipino: {
      title: "Medikal na Kasaysayan",
      noHistory: "Walang naitala na medikal na pagbisita",
      visitDate: "Petsa ng Pagbisita",
      hospital: "Ospital",
      doctor: "Doktor",
      diagnosis: "Diagnosis",
      symptoms: "Sintomas",
      notes: "Mga Tala",
      empty: "Magsimula sa pamamagitan ng pagbisita sa isang ospital",
    },
    Russian: {
      title: "Медицинская История",
      noHistory: "Нет записей о медицинских посещениях",
      visitDate: "Дата Посещения",
      hospital: "Больница",
      doctor: "Врач",
      diagnosis: "Диагноз",
      symptoms: "Симптомы",
      notes: "Примечания",
      empty: "Начните с посещения больницы",
    },
    Japanese: {
      title: "医療履歴",
      noHistory: "医療訪問が記録されていません",
      visitDate: "訪問日",
      hospital: "病院",
      doctor: "医者",
      diagnosis: "診断",
      symptoms: "症状",
      notes: "ノート",
      empty: "病院を訪問して医療履歴を開始してください",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.English

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Stethoscope className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
      </div>

      {dummyMedicalVisits.length === 0 ? (
        <Card className="p-8 text-center">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-muted-foreground">{t.noHistory}</p>
          <p className="text-sm text-muted-foreground mt-2">{t.empty}</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {dummyMedicalVisits.map((visit) => (
            <Card key={visit.id} className="p-6 hover:shadow-md transition-shadow duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t.visitDate}</p>
                    <p className="font-semibold text-foreground">{visit.visitDate}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.hospital}</p>
                  <p className="font-semibold text-foreground">{visit.hospitalName}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t.doctor}</p>
                    <p className="font-semibold text-foreground">{visit.doctorName}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.diagnosis}</p>
                  <p className="font-semibold text-primary">{visit.diagnosis}</p>
                </div>
              </div>

              {visit.symptoms.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-2">{t.symptoms}</p>
                  <div className="flex flex-wrap gap-2">
                    {visit.symptoms.map((symptom, idx) => (
                      <Badge key={idx} variant="secondary">
                        {symptom}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {visit.notes && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">{t.notes}</p>
                  <p className="text-foreground mt-2">{visit.notes}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
