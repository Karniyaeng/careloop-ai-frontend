export default function RegisterPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#081522] px-4 py-12 text-white">

      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"></div>

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#122638]/90 p-8 shadow-2xl sm:p-10">

        <div className="text-center">
          <h1 className="text-3xl font-bold">
            CareLoop <span className="text-teal-400">AI</span>
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Smart Healthcare Management
          </p>
        </div>

        <div className="mt-8 text-center">
          <h2 className="text-2xl font-bold">Create Your Account</h2>
          <p className="mt-2 text-sm text-slate-400">
            Join CareLoop AI for smarter healthcare.
          </p>
        </div>

        <form className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
            />
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-teal-500 py-4 font-bold text-[#081522] transition hover:bg-teal-400"
          >
            Create Account →
          </button>

        </form>

        <div className="my-7 border-t border-white/10"></div>

        <p className="text-center text-sm text-slate-400">
          Already have an account?{" "}
          <a href="/login" className="font-semibold text-teal-400 hover:text-teal-300">
            Sign In
          </a>
        </p>

        <p className="mt-6 text-center text-sm">
          <a href="/" className="text-slate-400 transition hover:text-white">
            ← Back to Home
          </a>
        </p>

      </div>
    </main>
  );
}