"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-h-screen bg-[#081522] px-4 py-8 text-white">

      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-slate-700 bg-[#122638] px-6 py-5">
        <h1 className="text-2xl font-bold text-teal-400">
          CareLoop AI
        </h1>

        <a
          href="/patient-dashboard"
          className="text-slate-300 hover:text-teal-400"
        >
          Dashboard
        </a>
      </nav>

      <section className="mx-auto max-w-2xl py-10">
        <div className="rounded-3xl border border-slate-700 bg-[#122638] p-8 shadow-xl">

          <div className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-teal-400 bg-teal-500/10 text-5xl">
              👤
            </div>

            <h2 className="mt-5 text-3xl font-bold">
              My Profile
            </h2>

            <p className="mt-2 text-slate-400">
              Manage your personal information
            </p>
          </div>

          <div className="mt-10 space-y-6">

            <div>
              <label className="font-semibold text-slate-200">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-[#081522] p-4 text-white placeholder-slate-500 outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-200">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-[#081522] p-4 text-white placeholder-slate-500 outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-200">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-[#081522] p-4 text-white placeholder-slate-500 outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-200">
                Date of Birth
              </label>
              <input
                type="date"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-[#081522] p-4 text-white outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-200">
                Gender
              </label>
              <select
                defaultValue=""
                className="mt-2 w-full rounded-xl border border-slate-600 bg-[#081522] p-4 text-white outline-none focus:border-teal-400"
              >
                <option value="" disabled>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-200">
                Address
              </label>
              <textarea
                rows={3}
                placeholder="Enter your address"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-[#081522] p-4 text-white placeholder-slate-500 outline-none focus:border-teal-400"
              />
            </div>

            <button
              type="button"
              onClick={() => setSaved(true)}
              className="w-full rounded-xl bg-teal-500 py-4 font-bold text-[#081522] transition hover:bg-teal-400"
            >
              Save Profile
            </button>

            {saved && (
              <p className="text-center text-sm text-teal-400">
                Profile form submitted successfully!
              </p>
            )}

          </div>

          <p className="mt-8 text-center">
            <a
              href="/patient-dashboard"
              className="text-teal-400 hover:underline"
            >
              ← Back to Dashboard
            </a>
          </p>

        </div>
      </section>
    </main>
  );
}