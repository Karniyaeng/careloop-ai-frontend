export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
}

export interface Doctor {
  id: string;
  clinicId: string;
  name: string;
  specialty: string;
  consultationFee: number;
}

export type TimeSlotStatus = "available" | "booked";
export type TimeOfDay = "Morning" | "Afternoon" | "Evening";

export interface TimeSlot {
  id: string;
  date: string; // Local calendar date in YYYY-MM-DD format.
  time: string; // Display value, e.g. "09:30 AM".
  startsAt: string; // Local time in HH:mm format.
  period: TimeOfDay;
  status: TimeSlotStatus;
}

export type VisitType = "In-Person" | "Video Consultation";

export interface BookingPayload {
  clinicId: string;
  doctorId: string;
  date: string;
  time: string;
  startsAt: string;
  patientName: string;
  visitType: VisitType;
  reason: string;
  consultationFee: number;
}
