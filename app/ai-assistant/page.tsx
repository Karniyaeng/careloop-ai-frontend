"use client";

import { useState } from "react";

export default function AIAssistantPage() {
  const [message, setMessage] = useState("");

  return (
    <main className="min-h-screen bg-[#081522] text-white p-6">
      <nav className="flex justify-between items-center bg-[#122638] border border-slate-700 p-5 rounded-2xl">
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

      <section className="max-w-3xl mx-auto mt-10">
        <div className="text-center">
          <div className="text-5xl mb-4">✦</div>

          <h2 className="text-3xl font-bold text-white">
            AI Health Assistant
          </h2>

          <p className="text-slate-400 mt-3">
            Your personal health support companion.
          </p>
        </div>

        <div className="bg-[#122638] border border-slate-700 rounded-2xl shadow-xl mt-8 p-6 min-h-96">

          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 text-xl">
              ✦
            </div>

            <div>
              <p className="font-semibold text-white">
                CareLoop AI
              </p>
              <p className="text-xs text-teal-400">
                Health Assistant
              </p>
            </div>
          </div>

          <div className="bg-[#1b3448] border border-slate-600 p-5 rounded-2xl max-w-lg">
            <p className="text-teal-400 font-semibold">
              Hello! Welcome to CareLoop AI.
            </p>

            <p className="text-slate-300 mt-2 leading-7">
              How can I help you today? You can ask general
              health-related questions or get guidance about
              using our healthcare services.
            </p>
          </div>

          <div className="mt-8">
            <label className="font-semibold text-slate-200">
              Ask your health question
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your question here..."
              className="w-full bg-[#081522] border border-slate-600 text-white placeholder-slate-500 rounded-xl p-4 mt-3 focus:outline-none focus:border-teal-400"
              rows={4}
            />

            <div className="flex justify-between items-center mt-4">
              <p className="text-xs text-slate-500">
                Ask a general health question
              </p>

              <button
                onClick={() => setMessage("")}
                className="bg-teal-500 text-[#081522] font-semibold px-8 py-3 rounded-xl hover:bg-teal-400 transition"
              >
                Send ↗️
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-slate-500 mt-6">
          This assistant does not provide medical diagnosis.
          For urgent symptoms, contact a qualified healthcare professional.
        </p>
      </section>
    </main>
  );
}