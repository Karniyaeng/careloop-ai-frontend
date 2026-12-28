export default function AppointmentPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#081522] px-4 py-12 text-white">

      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative mx-auto w-full max-w-2xl">

        <nav className="mb-8 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold">
            CareLoop <span className="text-teal-400">AI</span>
          </a>

          <a href="/patient-dashboard" className="text-sm text-slate-400 transition hover:text-teal-400">
            ← Dashboard
          </a>
        </nav>

        <div className="rounded-3xl border border-white/10 bg-[#122638]/95 p-7 shadow-2xl sm:p-10">

          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 text-3xl">
              📅
            </div>

            <h2 className="mt-6 text-3xl font-bold">
              Book Your Appointment
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Schedule your visit with a healthcare professional.
            </p>
          </div>

          <form className="mt-9 space-y-6">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Patient Name
              </label>
              <input
                type="text"
                placeholder="Enter patient name"
                className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Select Doctor
              </label>
              <select
                defaultValue=""
                className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition focus:border-teal-400"
              >
                <option value="" disabled>Select a doctor</option>
                <option>Dr. Arun Kumar</option>
                <option>Dr. Priya</option>
                <option>Dr. Karthik</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Select Clinic
              </label>
              <select
                defaultValue=""
                className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition focus:border-teal-400"
              >
                <option value="" disabled>Select a clinic</option>
                <option>City Heart Clinic</option>
                <option>Skin Care Clinic</option>
                <option>Health First Clinic</option>
              </select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Appointment Date
                </label>
                <input
                  type="date"
                  className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition focus:border-teal-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Appointment Time
                </label>
                <input
                  type="time"
                  className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition focus:border-teal-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Reason for Visit
              </label>
              <textarea
                placeholder="Describe your health concern..."
                rows={4}
                className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-xl bg-teal-500 py-4 font-bold text-[#081522] transition hover:bg-teal-400"
            >
              Confirm Appointment →
            </button>

          </form>

          <div className="my-7 border-t border-white/10"></div>

          <p className="text-center text-sm text-slate-400">
            Need to make changes? Contact your selected clinic.
          </p>

        </div>

      </div>
    </main>
  );
}