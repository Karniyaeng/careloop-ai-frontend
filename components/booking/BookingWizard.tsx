"use client";

import { useMemo, useState } from "react";
import { clinics, doctors, getLocalDateKey, timeSlots } from "../../data/mockBookingData";
import type { BookingPayload, TimeSlot } from "../../types/booking";
import DateTimeStep from "./DateTimeStep";
import ReviewStep from "./ReviewStep";

const steps = ["Select Clinic / Doctor", "Date & Time", "Review Details", "Confirmation"];

function formatDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
}

export default function BookingWizard() {
  const clinic = clinics[0];
  const doctor = doctors.find((item) => item.clinicId === clinic.id) ?? doctors[0];
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string | null>(() => getLocalDateKey(new Date()));
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [booking, setBooking] = useState<BookingPayload | null>(null);
  const selectedSlot = useMemo(
    () => timeSlots.find((slot) => slot.id === selectedSlotId && slot.date === selectedDate && slot.status === "available") ?? null,
    [selectedDate, selectedSlotId],
  );

  function chooseDate(date: string) {
    setSelectedDate(date);
    setSelectedSlotId(null);
  }

  function chooseSlot(slot: TimeSlot) {
    if (slot.status !== "available") return;
    setSelectedSlotId(slot.id);
  }

  return (
    <main className="min-h-screen bg-[var(--page-bg)] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <a href="#booking" className="flex items-center gap-3" aria-label="KGK CareLoop AI home">
            <span className="brand-mark" aria-hidden="true">K</span>
            <span>
              <span className="block text-sm font-bold tracking-tight text-[var(--text-primary)]">KGK CareLoop AI</span>
              <span className="block text-xs text-[var(--text-muted)]">Care, connected.</span>
            </span>
          </a>
          <span className="hidden text-sm text-[var(--text-muted)] sm:block">Appointment booking</span>
        </header>

        <div className="wizard-card" id="booking">
          <div className="border-b border-[var(--border)] px-5 py-6 sm:px-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Book an appointment</p>
                <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">Let&apos;s get you the care you need</h1>
              </div>
              <span className="hidden rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-muted)] sm:inline-flex">Step {currentStep} of 4</span>
            </div>
            <ol className="stepper" aria-label="Booking progress">
              {steps.map((step, index) => {
                const number = index + 1;
                const complete = currentStep > number;
                const active = currentStep === number;
                return (
                  <li key={step} className={`stepper-item ${active ? "stepper-item-active" : ""} ${complete ? "stepper-item-complete" : ""}`} aria-current={active ? "step" : undefined}>
                    <span className="stepper-circle">{complete ? "✓" : number}</span>
                    <span className="stepper-label">{step}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="px-5 py-7 sm:px-8 sm:py-9">
            {currentStep === 1 && (
              <section aria-labelledby="selected-care-heading">
                <p className="eyebrow">Your care team</p>
                <h2 id="selected-care-heading" className="section-title">Clinic &amp; doctor selected</h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">We&apos;ve preselected a demo care team so you can try the booking flow.</p>
                <div className="summary-card mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="avatar-mark" aria-hidden="true">AR</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[var(--text-primary)]">{doctor.name}</h3>
                    <p className="text-sm text-[var(--text-muted)]">{doctor.specialty}</p>
                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">{clinic.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">{clinic.address}, {clinic.city}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-[var(--text-muted)]">Consultation fee</p>
                    <p className="text-lg font-semibold text-[var(--text-primary)]">₹{doctor.consultationFee.toLocaleString("en-IN")}</p>
                  </div>
                </div>
                <div className="mt-8 flex justify-end border-t border-[var(--border)] pt-5">
                  <button className="btn-primary" type="button" onClick={() => setCurrentStep(2)}>Choose date &amp; time <span aria-hidden="true">→</span></button>
                </div>
              </section>
            )}

            {currentStep === 2 && (
              <DateTimeStep
                slots={timeSlots}
                selectedDate={selectedDate}
                selectedSlotId={selectedSlotId}
                onSelectDate={chooseDate}
                onSelectSlot={chooseSlot}
                onBack={() => setCurrentStep(1)}
                onContinue={() => { if (selectedSlot) setCurrentStep(3); }}
              />
            )}

            {currentStep === 3 && selectedSlot && (
              <ReviewStep
                clinic={clinic}
                doctor={doctor}
                slot={selectedSlot}
                onBack={() => setCurrentStep(2)}
                onConfirm={(payload) => { setBooking(payload); setCurrentStep(4); }}
              />
            )}

            {currentStep === 4 && booking && (
              <section className="mx-auto max-w-xl py-5 text-center" aria-labelledby="confirmation-heading">
                <div className="success-mark" aria-hidden="true">✓</div>
                <p className="eyebrow mt-5">Request received</p>
                <h2 id="confirmation-heading" className="section-title">Your appointment is confirmed</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--text-muted)]">
                  Thanks, {booking.patientName}. Your appointment with {doctor.name} is booked for {formatDate(booking.date)} at {booking.time}.
                </p>
                <div className="summary-card mt-6 text-left">
                  <div className="flex justify-between gap-4"><span className="text-sm text-[var(--text-muted)]">Clinic</span><span className="text-right text-sm font-medium text-[var(--text-primary)]">{clinic.name}</span></div>
                  <div className="mt-3 flex justify-between gap-4"><span className="text-sm text-[var(--text-muted)]">Visit type</span><span className="text-right text-sm font-medium text-[var(--text-primary)]">{booking.visitType}</span></div>
                  <div className="mt-3 flex justify-between gap-4"><span className="text-sm text-[var(--text-muted)]">Consultation fee</span><span className="text-right text-sm font-medium text-[var(--text-primary)]">₹{booking.consultationFee.toLocaleString("en-IN")}</span></div>
                </div>
                <button className="btn-primary mt-6 w-full sm:w-auto" type="button" onClick={() => window.alert("Payment UI placeholder — connect your payment module here.")}>Proceed to Payment UI <span aria-hidden="true">→</span></button>
                <p className="mt-3 text-xs text-[var(--text-muted)]">Payment is handled by the separate Payment UI module.</p>
              </section>
            )}
          </div>
          <footer className="border-t border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3 text-center text-xs text-[var(--text-muted)] sm:px-8">
            Demo booking flow · Sample data only
          </footer>
        </div>
      </div>
    </main>
  );
}
