export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Browser Extension
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Auto-suspend memory-hungry<br />
          <span className="text-[#58a6ff]">browser tabs</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Tab Memory Killer monitors every open tab and automatically suspends the ones eating your RAM — while keeping your whitelisted sites always alive.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $9/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. Works on Chrome &amp; Edge.</p>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          {[
            ["2× faster", "browsing after suspension"],
            ["< 1 MB", "extension footprint"],
            ["Whitelist", "critical sites always on"]
          ].map(([val, label]) => (
            <div key={val}>
              <p className="text-2xl font-bold text-[#58a6ff]">{val}</p>
              <p className="text-xs text-[#8b949e] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-extrabold text-white mb-1">$9</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Automatic tab suspension",
              "Configurable memory threshold",
              "Unlimited whitelist entries",
              "Usage analytics dashboard",
              "Chrome &amp; Edge support",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Start subscription
          </a>
          <p className="mt-3 text-xs text-[#484f58]">Powered by Lemon Squeezy · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does tab suspension work?",
              "The background service worker polls Chrome's tab memory API every 30 seconds. Any tab exceeding your configured threshold (default 200 MB) is discarded — its content is reloaded on demand when you click it."
            ],
            [
              "Will it suspend tabs I need?",
              "No. Add any domain to your whitelist and it will never be suspended, regardless of memory usage. Pinned tabs are also excluded by default."
            ],
            [
              "Which browsers are supported?",
              "Tab Memory Killer works on Google Chrome 88+ and Microsoft Edge 88+. Firefox support is on the roadmap."
            ]
          ].map(([q, a]) => (
            <details
              key={q as string}
              className="border border-[#21262d] rounded-lg bg-[#161b22] group"
            >
              <summary className="cursor-pointer px-5 py-4 font-semibold text-sm text-white list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg group-open:rotate-45 transition-transform inline-block">+</span>
              </summary>
              <p className="px-5 pb-4 text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Tab Memory Killer. All rights reserved.
      </footer>
    </main>
  );
}
