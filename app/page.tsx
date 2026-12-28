const features = [
  {
    icon: "✚",
    title: "Patient Management",
    description: "Organize patient profiles, records and medical information in one place.",
  },
  {
    icon: "◷",
    title: "Appointment Scheduling",
    description: "Manage doctor availability and patient appointments with ease.",
  },
  {
    icon: "⌘",
    title: "Clinic Operations",
    description: "Connect doctors, staff and everyday clinic activities.",
  },
  {
    icon: "✳️",
    title: "AI Assistance",
    description: "Explore AI-assisted summaries and smarter clinic workflows.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#14283f]">
      
      {/* NAVBAR */}
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#087e8b] text-2xl font-bold text-white">
              C
            </div>
            <div>
              <h2 className="text-xl font-bold">
                CareLoop <span className="text-[#087e8b]">AI</span>
              </h2>
              <p className="text-[10px] tracking-[3px] text-slate-500">
                SMARTER HEALTHCARE
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-teal-700">Features</a>
            <a href="#solutions" className="hover:text-teal-700">Solutions</a>
            <a href="#about" className="hover:text-teal-700">About</a>
            <a href="#pricing" className="hover:text-teal-700">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="/login" className="hidden text-sm font-semibold sm:block">
              Login
            </a>
            <a href="/register" className="rounded-lg bg-[#087e8b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#066b75]">
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
<section className="relative overflow-hidden bg-[#081522] text-white">
  <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"></div>
  <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:py-32">
    <div className="relative z-10">
      <span className="inline-block rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold tracking-widest text-teal-300">
        SMART HEALTHCARE MANAGEMENT
      </span>

      <h1 className="mt-8 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
        Better care.
        <br />
        Smarter
        <br />
        <span className="text-teal-400">clinics.</span>
      </h1>

      <p className="mt-7 max-w-lg text-lg leading-8 text-slate-300">
        Manage patients, appointments, doctors and clinic operations in one
        simple, intelligent healthcare platform.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="/register"
          className="rounded-xl bg-teal-500 px-7 py-4 font-semibold text-[#081522] transition hover:bg-teal-400"
        >
          Get Started →
        </a>
        <a
          href="#features"
          className="rounded-xl border border-slate-600 px-7 py-4 font-semibold text-white transition hover:border-teal-400"
        >
          Explore Features
        </a>
      </div>

      <p className="mt-8 text-sm text-slate-400">
        One platform. Connected healthcare.
      </p>
    </div>

    <div className="relative">
      <div className="rounded-3xl border border-white/10 bg-[#122638] p-6 shadow-2xl shadow-teal-950/30 sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Clinic overview</p>
            <h2 className="mt-1 text-xl font-bold">Dashboard</h2>
          </div>
          <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs text-teal-300">
            Live preview
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#1b3448] p-5">
            <p className="text-sm text-slate-400">Patients</p>
            <p className="mt-3 text-3xl font-bold">128</p>
            <p className="mt-2 text-xs text-teal-300">Patient records</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1b3448] p-5">
            <p className="text-sm text-slate-400">Appointments</p>
            <p className="mt-3 text-3xl font-bold">24</p>
            <p className="mt-2 text-xs text-teal-300">Today's demo</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1b3448] p-5">
            <p className="text-sm text-slate-400">Doctors</p>
            <p className="mt-3 text-3xl font-bold">08</p>
            <p className="mt-2 text-xs text-slate-400">Sample data</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1b3448] p-5">
            <p className="text-sm text-slate-400">Pending visits</p>
            <p className="mt-3 text-3xl font-bold">06</p>
            <p className="mt-2 text-xs text-amber-300">Needs attention</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-[#1b3448] p-5">
          <div className="flex items-center justify-between">
            <p className="font-semibold">CareLoop AI</p>
            <span className="text-xs text-teal-300">Clinic workspace</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
            <div className="h-full w-3/4 rounded-full bg-teal-400"></div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            A clearer view of everyday clinic operations.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* FEATURES */}
      <section id="features" className="bg-[#081522] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[3px] text-teal-700">
              Our platform
            </p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight">
              Everything your clinic needs.
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              A unified workspace designed to make clinic administration
              simpler, clearer and more organized.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-2xl text-teal-700">
                  {feature.icon}
                </div>
                <h3 className="mt-7 text-lg font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="bg-[#081522] py-24 text-white">
    
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-[3px] text-teal-700">
              Connected healthcare
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight">
              Your clinic. Your team. One platform.
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Give your healthcare team a shared digital workspace to
              coordinate everyday responsibilities and clinic operations.
            </p>
          </div>

          <div className="rounded-3xl bg-[#14283f] p-9 text-white sm:p-12">
            <div className="text-4xl text-teal-400">✳️</div>
            <h3 className="mt-8 text-3xl font-bold">
              Intelligence that supports better workflows.
            </h3>
            <p className="mt-5 leading-8 text-slate-300">
              CareLoop AI is designed to support healthcare teams with
              AI-assisted information and organized workflows.
              Clinical decisions remain with qualified professionals.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
<section id="about" className="bg-[#081522] py-24 text-white"> 
          <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="font-bold uppercase tracking-[3px] text-teal-700">
            How it works
          </p>
          <h2 className="mt-5 text-4xl font-bold">
            A simpler clinic workflow.
          </h2>

          <div className="mt-14 grid gap-10 text-left md:grid-cols-3">
            <div>
              <p className="text-sm font-bold text-teal-700">01 / SET UP</p>
              <h3 className="mt-4 text-xl font-bold">Create your workspace</h3>
              <p className="mt-3 leading-7 text-slate-500">
                Set up your clinic and organize your healthcare team.
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-teal-700">02 / MANAGE</p>
              <h3 className="mt-4 text-xl font-bold">Coordinate operations</h3>
              <p className="mt-3 leading-7 text-slate-500">
                Manage appointments, patients and clinic activities.
              </p>
            </div>

            <div>
              <p className="text-sm font-bold text-teal-700">03 / IMPROVE</p>
              <h3 className="mt-4 text-xl font-bold">Work more intelligently</h3>
              <p className="mt-3 leading-7 text-slate-500">
                Explore organized insights and AI-assisted support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-[#081522] py-24 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="font-bold uppercase tracking-[3px] text-teal-700">
            Subscription
          </p>
          <h2 className="mt-5 text-4xl font-bold">
            Built to grow with your clinic.
          </h2>
          <p className="mt-5 leading-8 text-slate-500">
            Flexible monthly subscription plans for clinics.
            Pricing and plan features will be announced at launch.
          </p>
          <a href="/register" className="mt-8 inline-block rounded-lg bg-[#087e8b] px-8 py-4 font-semibold text-white hover:bg-[#066b75]">
            Get Started →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#10243a] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <h2 className="text-2xl font-bold">
              CareLoop <span className="text-teal-400">AI</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Smarter Clinic Management.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            <a href="#features">Features</a>
            <a href="#solutions">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="/login">Login</a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-slate-500">
        </div>
      </footer>
    </main>
  );
}