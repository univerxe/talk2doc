export interface MedicalVisit {
  id: string
  hospitalName: string
  visitDate: string
  doctorName: string
  diagnosis: string
  notes: string
  symptoms: string[]
}

export interface Prescription {
  id: string
  medicationName: string
  dosage: string
  frequency: string
  duration: string
  startDate: string
  endDate: string
  prescribedBy: string
  hospitalVisitId: string
  reminderTimes: string[]
  refillCount?: number
  refillsRemaining?: number
}

export interface FollowUp {
  id: string
  hospitalVisitId: string
  hospitalName: string
  appointmentDate: string
  appointmentTime: string
  doctorName: string
  reason: string
  status: "scheduled" | "completed" | "cancelled"
  notes?: string
}

// Dummy data for demonstration
export const dummyMedicalVisits: MedicalVisit[] = [
  {
    id: "visit-1",
    hospitalName: "Seoul Medical Center",
    visitDate: "2025-11-05",
    doctorName: "Dr. Kim Jun-ho",
    diagnosis: "Common Cold",
    notes: "Mild symptoms, rest and hydration recommended",
    symptoms: ["Cough", "Sore throat", "Mild fever"],
  },
  {
    id: "visit-2",
    hospitalName: "Gangnam Hospital",
    visitDate: "2025-10-20",
    doctorName: "Dr. Park Mi-sun",
    diagnosis: "Hypertension",
    notes: "Blood pressure elevated, medication prescribed",
    symptoms: ["Headache", "Dizziness"],
  },
]

export const dummyPrescriptions: Prescription[] = [
  {
    id: "rx-1",
    medicationName: "Amoxicillin",
    dosage: "500mg",
    frequency: "3 times daily",
    duration: "7 days",
    startDate: "2025-11-05",
    endDate: "2025-11-12",
    prescribedBy: "Dr. Kim Jun-ho",
    hospitalVisitId: "visit-1",
    reminderTimes: ["08:00", "14:00", "20:00"],
    refillCount: 0,
    refillsRemaining: 0,
  },
  {
    id: "rx-2",
    medicationName: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    duration: "Ongoing",
    startDate: "2025-10-20",
    endDate: "2026-10-20",
    prescribedBy: "Dr. Park Mi-sun",
    hospitalVisitId: "visit-2",
    reminderTimes: ["09:00"],
    refillCount: 11,
    refillsRemaining: 11,
  },
]

export const dummyFollowUps: FollowUp[] = [
  {
    id: "followup-1",
    hospitalVisitId: "visit-1",
    hospitalName: "Seoul Medical Center",
    appointmentDate: "2025-11-19",
    appointmentTime: "10:00",
    doctorName: "Dr. Kim Jun-ho",
    reason: "Follow-up check for cold symptoms",
    status: "scheduled",
  },
  {
    id: "followup-2",
    hospitalVisitId: "visit-2",
    hospitalName: "Gangnam Hospital",
    appointmentDate: "2025-12-20",
    appointmentTime: "14:00",
    doctorName: "Dr. Park Mi-sun",
    reason: "Blood pressure check and medication review",
    status: "scheduled",
  },
]
