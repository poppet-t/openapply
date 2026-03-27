export default function HeroSection() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-16 py-24">
      {/* Navbar */}
      <nav className="flex items-center justify-between mb-32">
        <div className="text-2xl tracking-tight text-white">OpenApply</div>
        <button className="px-6 py-2 rounded-lg border border-white/10 text-white/90 hover:bg-white/5 transition-all">
          Login
        </button>
      </nav>

      {/* Hero Content */}
      <div className="flex flex-col items-center text-center">
        <h1 className="text-7xl tracking-tight text-white mb-6 max-w-4xl" style={{ fontSize: '72px', fontWeight: 700, lineHeight: 1.1 }}>
          Apply to 100 Jobs in 1 Click
        </h1>
        <p className="text-xl text-white/60 mb-12 max-w-2xl" style={{ fontSize: '20px', fontWeight: 400 }}>
          Automate your job search with AI-powered applications. Discover, verify, and apply to opportunities instantly.
        </p>

        <div className="flex gap-4">
          <button
            className="px-8 py-4 rounded-xl bg-[#b26eff] text-white shadow-[0_0_40px_rgba(178,110,255,0.4)] hover:shadow-[0_0_60px_rgba(178,110,255,0.5)] transition-all"
            style={{ fontWeight: 600 }}
          >Get Started Free</button>
          <button
            className="px-8 py-4 rounded-xl border border-white/20 text-white hover:bg-white/5 transition-all"
            style={{ fontWeight: 600 }}
          >
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
}
