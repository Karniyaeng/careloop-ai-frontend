"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { BookingPayload, Clinic, Doctor, TimeSlot, VisitType } from "../../types/booking";

interface ReviewStepProps {
  clinic: Clinic;
  doctor: Doctor;
  slot: TimeSlot;
  onBack: () => void;
  onConfirm: (payload: BookingPayload) => void;
}

interface FormErrors {
  patientName?: string;
  reason?: string;
}

const MAX_NAME_LENGTH = 80;
const MAX_REASON_LENGTH = 500;

function formatAppointmentDate(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function ReviewStep({ clinic, doctor, slot, onBack, onConfirm }: ReviewStepProps) {
  const [patientName, setPatientName] = useState("Aarav Sharma");
  const [visitType, setVisitType] = useState<VisitType>("In-Person");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  function validate(nameValue = patientName, reasonValue = reason): FormErrors {
    const next: FormErrors = {};
    const trimmedName = nameValue.trim();
    const trimmedReason = reasonValue.trim();
    if (!trimmedName) next.patientName = "Enter the patient's name.";
    else if (trimmedName.length > MAX_NAME_LENGTH) next.patientName = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
    if (!trimmedReason) next.reason = "Add a brief reason for the visit.";
    else if (trimmedReason.length < 10) next.reason = "Please enter at least 10 characters.";
    else if (trimmedReason.length > MAX_REASON_LENGTH) next.reason = `Reason must be ${MAX_REASON_LENGTH} characters or fewer.`;
    return next;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttemptedSubmit(true);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onConfirm({
      clinicId: clinic.id,
      doctorId: doctor.id,
      date: slot.date,
      time: slot.time,
      startsAt: slot.startsAt,
      patientName: patientName.trim(),
      visitType,
      reason: reason.trim(),
      consultationFee: doctor.consultationFee,
    });
  }

  function updateName(value: string) {
    setPatientName(value);
    if (attemptedSubmit) setErrors(validate(value, reason));
  }

  function updateReason(value: string) {
    setReason(value);
    if (attemptedSubmit) setErrors(validate(patientName, value));
  }

  return (
    <section aria-labelledby="review-heading">
      <div className="mb-7">
        <p className="eyebrow">Almost there</p>
        <h2 id="review-heading" className="section-title">Review your appointment</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Check the details and tell us a little about your visit.</p>
      </div>

      <div className="summary-card mb-7">
        <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-primary)]">Your appointment</p>
            <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">{doctor.name}</h3>
            <p className="text-sm text-[var(--text-muted)]">{doctor.specialty}</p>
          </div>
          <span className="fee-chip">{formatCurrency(doctor.consultationFee)}</span>
        </div>
        <dl className="summary-grid pt-5">
          <div><dt>Clinic</dt><dd>{clinic.name}</dd><dd className="summary-subtext">{clinic.address}, {clinic.city}</dd></div>
          <div><dt>Date</dt><dd>{formatAppointmentDate(slot.date)}</dd></div>
          <div><dt>Time</dt><dd>{slot.time}</dd></div>
          <div><dt>Consultation fee</dt><dd>{formatCurrency(doctor.consultationFee)}</dd></div>
        </dl>
      </div>

      <form onSubmit={submit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="patient-name">Patient name <span className="text-rose-600">*</span></label>
            <input
              id="patient-name"
              className={`text-field ${errors.patientName ? "text-field-error" : ""}`}
              type="text"
              autoComplete="name"
              maxLength={MAX_NAME_LENGTH + 1}
              value={patientName}
              onChange={(event) => updateName(event.target.value)}
              aria-invalid={Boolean(errors.patientName)}
              aria-describedby={errors.patientName ? "patient-name-error" : undefined}
              placeholder="Enter patient name"
            />
            {errors.patientName && <p className="field-error" id="patient-name-error">{errors.patientName}</p>}
          </div>
          <div>
            <label className="field-label" htmlFor="visit-type">Visit type <span className="text-rose-600">*</span></label>
            <select id="visit-type" className="text-field" value={visitType} onChange={(event) => setVisitType(event.target.value as VisitType)}>
              <option>In-Person</option>
              <option>Video Consultation</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="visit-reason">Reason for visit / symptoms <span className="text-rose-600">*</span></label>
            <textarea
              id="visit-reason"
              className={`text-field min-h-28 resize-y ${errors.reason ? "text-field-error" : ""}`}
              value={reason}
              maxLength={MAX_REASON_LENGTH + 1}
              onChange={(event) => updateReason(event.target.value)}
              aria-invalid={Boolean(errors.reason)}
              aria-describedby={errors.reason ? "visit-reason-error" : "visit-reason-help"}
              placeholder="Briefly describe what you'd like help with (10–500 characters)"
            />
            <div className="mt-1 flex justify-between gap-3">
              {errors.reason ? <p className="field-error" id="visit-reason-error">{errors.reason}</p> : <p className="text-xs text-[var(--text-muted)]" id="visit-reason-help">Please avoid sharing highly sensitive information here.</p>}
              <span className="shrink-0 text-xs text-[var(--text-muted)]">{reason.length}/{MAX_REASON_LENGTH}</span>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:justify-between">
          <button className="btn-secondary" type="button" onClick={onBack}>Back</button>
          <button className="btn-primary" type="submit">Confirm Booking <span aria-hidden="true">→</span></button>
        </div>
      </form>
    </section>
  );
}
