const doctors = [
  {
    name: "Dr. Arun Kumar",
    specialty: "Cardiologist",
    clinic: "City Heart Clinic",
    location: "Trichy",
    fee: "₹500",
    initials: "AK",
  },
  {
    name: "Dr. Priya",
    specialty: "Dermatologist",
    clinic: "Skin Care Clinic",
    location: "Trichy",
    fee: "₹400",
    initials: "DP",
  },
  {
    name: "Dr. Karthik",
    specialty: "General Physician",
    clinic: "Health First Clinic",
    location: "Trichy",
    fee: "₹300",
    initials: "DK",
  },
];

export default function DoctorsPage() {
  return (
    <main className="min-h-screen bg-[#081522] text-white">

      <nav className="border-b border-white/10 bg-[#0b1d2c] px-6 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="text-2xl font-bold">
            CareLoop <span className="text-teal-400">AI</span>
          </a>

          <a href="/patient-dashboard" className="text-sm font-medium text-slate-300 transition hover:text-teal-400">
            ← Dashboard
          </a>
        </div>
      </nav>

      <section className="border-b border-white/10 bg-gradient-to-r from-[#122638] to-[#123b48] px-6 py-14 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
            Healthcare Specialists
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Find the Right Doctor
          </h2>

          <p className="mt-3 max-w-xl text-slate-300">
            Connect with experienced healthcare professionals
            and take the next step towards better health.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8">

        <div className="mb-9">
          <label className="mb-3 block text-sm font-medium text-slate-300">
            Search Doctors
          </label>

          <input
            type="text"
            placeholder="Search doctor or specialization..."
            className="w-full rounded-xl border border-slate-700 bg-[#122638] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
          />
        </div>

        <div className="mb-7 flex items-center justify-between">
          <h3 className="text-2xl font-bold">Available Doctors</h3>
          <span className="rounded-full bg-teal-400/10 px-4 py-2 text-sm font-medium text-teal-400">
            {doctors.length} Doctors
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="group rounded-2xl border border-white/10 bg-[#122638] p-7 transition duration-300 hover:-translate-y-2 hover:border-teal-400/50 hover:shadow-xl hover:shadow-teal-900/20"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 text-xl font-bold text-teal-400">
                  {doctor.initials}
                </div>

                <div>
                  <h4 className="text-lg font-bold group-hover:text-teal-400">
                    {doctor.name}
                  </h4>
                  <p className="mt-1 text-sm text-teal-400">
                    {doctor.specialty}
                  </p>
                </div>
              </div>

              <div className="my-6 border-t border-white/10"></div>

              <div className="space-y-3 text-sm text-slate-300">
                <p>🏥 {doctor.clinic}</p>
                <p>📍 {doctor.location}</p>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-[#0b1d2c] p-4">
                <span className="text-sm text-slate-400">
                  Consultation Fee
                </span>
                <span className="text-xl font-bold text-teal-400">
                  {doctor.fee}
                </span>
              </div>

              <a
                href="/appointments"
                className="mt-5 block w-full rounded-xl bg-teal-500 py-3 text-center font-bold text-[#081522] transition hover:bg-teal-400"
              >
                Book Appointment →
              </a>
            </div>
          ))}
        </div>

      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        CareLoop AI · Smart Healthcare Management
      </footer>

    </main>
  );
}