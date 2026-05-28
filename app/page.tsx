export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full mb-6">
          Education Tech
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
          Track and Optimize<br />
          <span className="text-[#58a6ff]">Your Study Habits</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-8">
          Log study sessions, track focus time, identify your optimal study patterns, and get personalized recommendations for better retention — built for college students.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors duration-200"
        >
          Start for $7/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. No hidden fees.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            ["📚", "Session Logging"],
            ["⏱️", "Focus Tracking"],
            ["📊", "Pattern Analysis"],
            ["💡", "Smart Recommendations"]
          ].map(([icon, label]) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-medium text-[#c9d1d9]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center px-4 py-20">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">Everything you need to study smarter.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 max-w-sm w-full text-center shadow-xl">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$7</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited session logging",
              "Focus time analytics",
              "Pattern & trend charts",
              "Personalized study tips",
              "Parent dashboard access"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "Who is StudyTrack for?",
              a: "College students who want to study more effectively, and parents who want visibility into their child's study habits."
            },
            {
              q: "How does the pattern analysis work?",
              a: "We analyze your logged sessions to surface your most productive times of day, optimal session lengths, and subject-specific trends."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel with one click from your account settings. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} StudyTrack. All rights reserved.
      </footer>
    </main>
  );
}
