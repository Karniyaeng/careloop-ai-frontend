export default function MedicalHistoryPage() {
  const records = [
    {
      title: "General Checkup",
      doctor: "Dr. Arun Kumar",
      date: "10 December 2026",
      status: "Completed",
      icon: "🩺",
    },
    {
      title: "Skin Consultation",
      doctor: "Dr. Priya",
      date: "15 November 2026",
      status: "Completed",
      icon: "💊",
    },
    {
      title: "Blood Test",
      doctor: "City Health Clinic",
      date: "05 October 2026",
      status: "Report Available",
      icon: "🧪",
    },
  ];

  return (
    <main className="min-h-screen bg-[#081522] px-6 py-8 text-white">

      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-[#122638] px-6 py-5">
        <a href="/" className="text-2xl font-bold">
          CareLoop <span className="text-teal-400">AI</span>
        </a>
        <a href="/patient-dashboard" className="text-sm text-slate-300 transition hover:text-teal-400">
          ← Dashboard
        </a>
      </nav>

      <section className="mx-auto mt-10 max-w-6xl">

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
            Patient Records
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Medical History
          </h2>
          <p className="mt-3 text-slate-400">
            View and manage your previous medical records and reports.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-[#122638] p-6">
            <p className="text-sm text-slate-400">Total Records</p>
            <h3 className="mt-3 text-3xl font-bold text-teal-400">03</h3>
            <p className="mt-2 text-xs text-slate-500">Medical records</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#122638] p-6">
            <p className="text-sm text-slate-400">Appointments</p>
            <h3 className="mt-3 text-3xl font-bold text-teal-400">02</h3>
            <p className="mt-2 text-xs text-slate-500">Completed visits</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#122638] p-6">
            <p className="text-sm text-slate-400">Reports</p>
            <h3 className="mt-3 text-3xl font-bold text-teal-400">01</h3>
            <p className="mt-2 text-xs text-slate-500">Available report</p>
          </div>

        </div>

        <div className="mt-12">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">Previous Records</h3>
            <p className="mt-2 text-sm text-slate-400">
              Your recent healthcare activity.
            </p>
          </div>

          <div className="space-y-4">
            {records.map((record) => (
              <div
                key={record.title}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#122638] p-6 transition hover:border-teal-400/40 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-400/10 text-2xl">
                    {record.icon}
                  </div>

                  <div>
                    <h4 className="text-lg font-bold">
                      {record.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-300">
                      {record.doctor}
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      {record.date}
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-400">
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </section>

      <footer className="mx-auto mt-14 max-w-6xl border-t border-white/10 py-6 text-center text-sm text-slate-500">
        CareLoop AI · Smart Healthcare Management
      </footer>

    </main>
  );
}