const dashboardItems = [
  {
    title: "Find Doctors",
    description: "Discover experienced doctors and specialists.",
    link: "/doctors",
    icon: "👨‍⚕️",
    number: "01",
  },
  {
    title: "Find Clinics",
    description: "Explore trusted healthcare clinics.",
    link: "/clinics",
    icon: "🏥",
    number: "02",
  },
  {
    title: "My Appointments",
    description: "Manage your upcoming appointments.",
    link: "/appointments",
    icon: "📅",
    number: "03",
  },
  {
    title: "Medical History",
    description: "Access your medical records securely.",
    link: "/medical-history",
    icon: "📋",
    number: "04",
  },
  {
    title: "AI Health Assistant",
    description: "Get assistance with your health questions.",
    link: "/ai-assistant",
    icon: "🤖",
    number: "05",
  },
  {
    title: "My Profile",
    description: "Manage your personal information.",
    link: "/profile",
    icon: "👤",
    number: "06",
  },
];

export default function PatientDashboard() {
  return (
    <main className="min-h-screen bg-[#081522] text-white">

      <nav className="border-b border-white/10 bg-[#0b1d2c]/90 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold">
            CareLoop <span className="text-teal-400">AI</span>
          </h1>

          <a
            href="/"
            className="rounded-lg border border-white/10 px-5 py-2 text-sm text-slate-300 transition hover:border-red-400 hover:text-red-400"
          >
            Logout →
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="relative overflow-hidden rounded-3xl border border-teal-400/20 bg-gradient-to-r from-[#122638] to-[#123b48] p-8 sm:p-12">
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
              Patient Portal
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Welcome to Your Dashboard
            </h2>

            <p className="mt-4 max-w-xl text-slate-300">
              Your healthcare journey starts here. Find doctors,
              manage appointments and access your health information
              in one place.
            </p>

            <a
              href="/doctors"
              className="mt-7 inline-block rounded-xl bg-teal-500 px-6 py-3 font-bold text-[#081522] transition hover:bg-teal-400"
            >
              Find a Doctor →
            </a>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-teal-400/10"></div>
        </div>

        <div className="mt-12">
          <div>
            <h2 className="text-2xl font-bold">Your Healthcare Services</h2>
            <p className="mt-2 text-slate-400">
              Everything you need to manage your healthcare.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardItems.map((item) => (
              <a
                key={item.title}
                href={item.link}
                className="group rounded-2xl border border-white/10 bg-[#122638] p-7 transition duration-300 hover:-translate-y-2 hover:border-teal-400/50 hover:bg-[#193449] hover:shadow-xl hover:shadow-teal-900/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-400/10 text-3xl">
                    {item.icon}
                  </div>

                  <span className="text-sm font-semibold text-slate-500">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold transition group-hover:text-teal-400">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>

                <p className="mt-6 font-semibold text-teal-400">
                  Explore Service →
                </p>
              </a>
            ))}
          </div>
        </div>

      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-500">
        CareLoop AI · Smart Healthcare Management
      </footer>

    </main>
  );
}