"use client"

import { Calendar, MapPin, Clock, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { dummyFollowUps } from "@/lib/medical-data"

interface FollowUpsProps {
  language: string
}

export default function FollowUps({ language }: FollowUpsProps) {
  const translations = {
    English: {
      title: "Follow-Up Appointments",
      noFollowUps: "No follow-up appointments",
      appointmentDate: "Appointment Date",
      appointmentTime: "Time",
      hospital: "Hospital",
      doctor: "Doctor",
      reason: "Reason",
      status: "Status",
      scheduled: "Scheduled",
      completed: "Completed",
      cancelled: "Cancelled",
      reschedule: "Reschedule",
      empty: "No upcoming follow-ups scheduled",
      notes: "Notes",
    },
    Korean: {
      title: "추적 검진",
      noFollowUps: "추적 검진이 없습니다",
      appointmentDate: "예약 날짜",
      appointmentTime: "시간",
      hospital: "병원",
      doctor: "의사",
      reason: "사유",
      status: "상태",
      scheduled: "예약됨",
      completed: "완료됨",
      cancelled: "취소됨",
      reschedule: "다시 예약",
      empty: "예정된 추적 검진이 없습니다",
      notes: "메모",
    },
    Chinese: {
      title: "后续预约",
      noFollowUps: "没有后续预约",
      appointmentDate: "预约日期",
      appointmentTime: "时间",
      hospital: "医院",
      doctor: "医生",
      reason: "原因",
      status: "状态",
      scheduled: "已安排",
      completed: "已完成",
      cancelled: "已取消",
      reschedule: "重新安排",
      empty: "没有安排后续预约",
      notes: "注释",
    },
    Vietnamese: {
      title: "Cuộc Hẹn Tái Khám",
      noFollowUps: "Không có cuộc hẹn tái khám",
      appointmentDate: "Ngày Hẹn",
      appointmentTime: "Giờ",
      hospital: "Bệnh Viện",
      doctor: "Bác Sĩ",
      reason: "Lý Do",
      status: "Trạng Thái",
      scheduled: "Đã Hẹn",
      completed: "Hoàn Thành",
      cancelled: "Đã Hủy",
      reschedule: "Hẹn Lại",
      empty: "Không có cuộc hẹn tái khám nào sắp tới",
      notes: "Ghi Chú",
    },
    Thai: {
      title: "การติดตามผล",
      noFollowUps: "ไม่มีการติดตามผล",
      appointmentDate: "วันที่นัดหมาย",
      appointmentTime: "เวลา",
      hospital: "โรงพยาบาล",
      doctor: "แพทย์",
      reason: "เหตุผล",
      status: "สถานะ",
      scheduled: "กำหนด",
      completed: "เสร็จสิ้น",
      cancelled: "ยกเลิก",
      reschedule: "เปลี่ยนนัดใหม่",
      empty: "ไม่มีการติดตามผลที่กำหนดไว้",
      notes: "หมายเหตุ",
    },
    Uzbek: {
      title: "Keyingi Tekshiruv Vaqti",
      noFollowUps: "Keyingi tekshiruv vaqti yo'q",
      appointmentDate: "Tekshiruv Sanasi",
      appointmentTime: "Vaqt",
      hospital: "Shifoxona",
      doctor: "Shifokor",
      reason: "Sabab",
      status: "Holati",
      scheduled: "Belgilangan",
      completed: "Yakunlangan",
      cancelled: "Bekor Qilindi",
      reschedule: "Qayta Belgilash",
      empty: "Keyingi tekshiruv belgilanmagan",
      notes: "Eslatmalar",
    },
    Nepali: {
      title: "अनुवर्ती नियुक्तियाँ",
      noFollowUps: "अनुवर्ती नियुक्तियाँ नेई",
      appointmentDate: "नियुक्ति मिति",
      appointmentTime: "समय",
      hospital: "अस्पताल",
      doctor: "डाक्टर",
      reason: "कारण",
      status: "स्थिति",
      scheduled: "तय गरिएको",
      completed: "पूरा भएको",
      cancelled: "रद्द गरिएको",
      reschedule: "पुनः तय गर्नुहोस्",
      empty: "आउने अनुवर्ती नियुक्तियाँ तय गरिएको छैन",
      notes: "नोटहरू",
    },
    Indonesian: {
      title: "Janji Temu Lanjutan",
      noFollowUps: "Tidak ada janji temu lanjutan",
      appointmentDate: "Tanggal Janji",
      appointmentTime: "Waktu",
      hospital: "Rumah Sakit",
      doctor: "Dokter",
      reason: "Alasan",
      status: "Status",
      scheduled: "Dijadwalkan",
      completed: "Selesai",
      cancelled: "Dibatalkan",
      reschedule: "Jadwalkan Ulang",
      empty: "Tidak ada janji temu lanjutan yang dijadwalkan",
      notes: "Catatan",
    },
    Filipino: {
      title: "Mga Pagbabalik na Appointment",
      noFollowUps: "Walang pagbabalik na appointment",
      appointmentDate: "Petsa ng Appointment",
      appointmentTime: "Oras",
      hospital: "Ospital",
      doctor: "Doktor",
      reason: "Dahilan",
      status: "Status",
      scheduled: "Nakaplanong",
      completed: "Nakompleto",
      cancelled: "Kinansela",
      reschedule: "I-reschedule",
      empty: "Walang nakaplanong pagbabalik na appointment",
      notes: "Mga Tala",
    },
    Russian: {
      title: "Контрольные Приемы",
      noFollowUps: "Нет контрольных приемов",
      appointmentDate: "Дата Приема",
      appointmentTime: "Время",
      hospital: "Больница",
      doctor: "Врач",
      reason: "Причина",
      status: "Статус",
      scheduled: "Запланировано",
      completed: "Завершено",
      cancelled: "Отменено",
      reschedule: "Перенести",
      empty: "Не запланировано контрольных приемов",
      notes: "Примечания",
    },
    Japanese: {
      title: "フォローアップ予約",
      noFollowUps: "フォローアップ予約がありません",
      appointmentDate: "予約日",
      appointmentTime: "時間",
      hospital: "病院",
      doctor: "医者",
      reason: "理由",
      status: "ステータス",
      scheduled: "予約済み",
      completed: "完了",
      cancelled: "キャンセル",
      reschedule: "再予約",
      empty: "予定されているフォローアップがありません",
      notes: "ノート",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.English

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500 hover:bg-green-600">{t.completed}</Badge>
      case "cancelled":
        return <Badge variant="destructive">{t.cancelled}</Badge>
      default:
        return <Badge>{t.scheduled}</Badge>
    }
  }

  const isUpcoming = (date: string) => new Date(date) > new Date()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">{t.title}</h2>
      </div>

      {dummyFollowUps.length === 0 ? (
        <Card className="p-8 text-center">
          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-muted-foreground">{t.noFollowUps}</p>
          <p className="text-sm text-muted-foreground mt-2">{t.empty}</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {dummyFollowUps.map((followUp) => (
            <Card
              key={followUp.id}
              className={`p-6 transition-all duration-300 ${
                followUp.status === "cancelled" ? "opacity-60" : ""
              } ${isUpcoming(followUp.appointmentDate) ? "border-l-4 border-l-primary" : ""}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{followUp.reason}</h3>
                  <p className="text-sm text-muted-foreground">{followUp.hospitalName}</p>
                </div>
                {getStatusBadge(followUp.status)}
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.appointmentDate}</p>
                    <p className="font-semibold text-foreground">{followUp.appointmentDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.appointmentTime}</p>
                    <p className="font-semibold text-foreground">{followUp.appointmentTime}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">{t.doctor}</p>
                    <p className="font-semibold text-foreground">{followUp.doctorName}</p>
                  </div>
                </div>
              </div>

              {followUp.notes && (
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">{t.notes}</p>
                  <p className="text-foreground mt-1">{followUp.notes}</p>
                </div>
              )}

              {followUp.status === "scheduled" && isUpcoming(followUp.appointmentDate) && (
                <Button variant="outline" className="w-full mt-4 gap-2 bg-transparent">
                  <AlertCircle className="w-4 h-4" />
                  {t.reschedule}
                </Button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
