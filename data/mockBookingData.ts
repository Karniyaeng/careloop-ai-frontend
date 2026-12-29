import type { Clinic, Doctor, TimeOfDay, TimeSlot } from "../types/booking";

export const clinics: Clinic[] = [
  {
    id: "clinic-lakeview",
    name: "KGK Lakeview Clinic",
    address: "18 Lakeview Road",
    city: "Bengaluru",
  },
  {
    id: "clinic-central",
    name: "KGK Central Care",
    address: "42 Residency Avenue",
    city: "Bengaluru",
  },
];

export const doctors: Doctor[] = [
  {
    id: "doctor-ananya-rao",
    clinicId: "clinic-lakeview",
    name: "Dr. Ananya Rao",
    specialty: "General Physician",
    consultationFee: 750,
  },
  {
    id: "doctor-rohan-mehta",
    clinicId: "clinic-central",
    name: "Dr. Rohan Mehta",
    specialty: "Cardiologist",
    consultationFee: 1200,
  },
];

function toLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getPeriod(hour: number): TimeOfDay {
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  return "Evening";
}

function formatTime(hour: number, minute: number): string {
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${String(displayHour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${suffix}`;
}

/** Creates a rolling seven-day demo schedule using the viewer's local dates. */
function createMockTimeSlots(): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const times = [
    [9, 0], [9, 30], [10, 0], [10, 30], [11, 0], [11, 30],
    [12, 0], [13, 0], [13, 30], [14, 0], [14, 30], [15, 0], [15, 30],
    [16, 0], [16, 30], [17, 0], [17, 30], [18, 0], [18, 30],
  ];
  const bookedByDay: number[][] = [
    [1, 6, 12, 16], [3, 8, 14], [0, 5, 10, 17], [2, 9, 15],
    [4, 7, 13, 18], [1, 11, 16], [0, 6, 12, 17],
  ];

  for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + dayOffset);
    const dateKey = toLocalDateKey(date);

    times.forEach(([hour, minute], index) => {
      const startsAt = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      slots.push({
        id: `${dateKey}-${startsAt}`,
        date: dateKey,
        time: formatTime(hour, minute),
        startsAt,
        period: getPeriod(hour),
        status: bookedByDay[dayOffset].includes(index) ? "booked" : "available",
      });
    });
  }

  return slots;
}

export const timeSlots: TimeSlot[] = createMockTimeSlots();

export function getLocalDateKey(date: Date): string {
  return toLocalDateKey(date);
}
