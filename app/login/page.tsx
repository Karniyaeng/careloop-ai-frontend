export default function LoginPage() {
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

        <div className="mt-9 text-center">
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-400">
            Sign in to continue to your account.
          </p>
        </div>

        <form className="mt-8 space-y-5">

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
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-600 bg-[#0b1d2c] p-4 text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400"
            />
          </div>

          <div className="text-right">
            <a href="#" className="text-sm text-teal-400 hover:text-teal-300">
              Forgot Password?
            </a>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-teal-500 py-4 font-bold text-[#081522] transition hover:bg-teal-400"
          >
            Sign In →
          </button>

        </form>

        <div className="my-7 border-t border-white/10"></div>

        <p className="text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <a href="/register" className="font-semibold text-teal-400 hover:text-teal-300">
            Create Account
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