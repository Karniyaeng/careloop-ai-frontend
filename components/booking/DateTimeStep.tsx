"use client";

import { useMemo } from "react";
import { getLocalDateKey } from "../../data/mockBookingData";
import type { TimeOfDay, TimeSlot } from "../../types/booking";

interface DateTimeStepProps {
  slots: TimeSlot[];
  selectedDate: string | null;
  selectedSlotId: string | null;
  onSelectDate: (date: string) => void;
  onSelectSlot: (slot: TimeSlot) => void;
  onBack: () => void;
  onContinue: () => void;
}

const periods: TimeOfDay[] = ["Morning", "Afternoon", "Evening"];

function getDateLabel(dateKey: string, index: number): { weekday: string; day: string; month: string } {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return {
    weekday: index === 0 ? "Today" : date.toLocaleDateString("en", { weekday: "short" }),
    day: String(date.getDate()).padStart(2, "0"),
    month: date.toLocaleDateString("en", { month: "short" }),
  };
}

export default function DateTimeStep({
  slots,
  selectedDate,
  selectedSlotId,
  onSelectDate,
  onSelectSlot,
  onBack,
  onContinue,
}: DateTimeStepProps) {
  const dates = useMemo(() => [...new Set(slots.map((slot) => slot.date))], [slots]);
  const slotsForDate = slots.filter((slot) => slot.date === selectedDate);
  const canContinue = slotsForDate.some(
    (slot) => slot.id === selectedSlotId && slot.status === "available",
  );

  return (
    <section aria-labelledby="date-time-heading">
      <div className="mb-7">
        <p className="eyebrow">Choose a time that works for you</p>
        <h2 id="date-time-heading" className="section-title">Select date &amp; time</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">All times are shown in your local time zone.</p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">Available dates</h3>
        <div className="date-strip" aria-label="Choose an appointment date">
          {dates.map((date, index) => {
            const label = getDateLabel(date, index);
            const active = date === selectedDate;
            return (
              <button
                type="button"
                key={date}
                aria-pressed={active}
                onClick={() => onSelectDate(date)}
                className={`date-option ${active ? "date-option-active" : ""}`}
              >
                <span className="text-xs font-medium">{label.weekday}</span>
                <span className="text-xl font-semibold leading-none">{label.day}</span>
                <span className="text-xs">{label.month}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {periods.map((period) => {
          const group = slotsForDate.filter((slot) => slot.period === period);
          if (group.length === 0) return null;
          return (
            <section key={period} aria-label={`${period} time slots`}>
              <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">{period}</h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {group.map((slot) => {
                  const booked = slot.status === "booked";
                  const selected = slot.id === selectedSlotId && !booked;
                  return (
                    <button
                      type="button"
                      key={slot.id}
                      disabled={booked}
                      aria-pressed={selected}
                      onClick={() => onSelectSlot(slot)}
                      className={`slot-option ${selected ? "slot-option-selected" : ""} ${booked ? "slot-option-booked" : ""}`}
                    >
                      <span>{slot.time}</span>
                      {booked && <span className="ml-1 text-[10px] font-medium">Booked</span>}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-between">
        <button className="btn-secondary" type="button" onClick={onBack}>Back</button>
        <button className="btn-primary" type="button" disabled={!canContinue} onClick={onContinue}>
          Continue to Review <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {selectedDate ? `Selected date ${selectedDate}.` : "Choose a date."}
      </p>
    </section>
  );
}
