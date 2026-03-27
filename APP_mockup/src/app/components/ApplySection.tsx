export default function ApplySection() {
  return (
    <section className="w-full max-w-[1280px] mx-auto px-16 py-24">
      <h2 className="text-center text-white mb-16" style={{ fontSize: '48px', fontWeight: 700 }}>
        Apply Instantly
      </h2>

      <div
        className="p-10 rounded-2xl backdrop-blur-md border border-white/10"
        style={{
          background: 'rgba(15, 23, 42, 0.5)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        }}
      >
        <div className="max-w-2xl mx-auto">
          <h4 className="text-white mb-8 text-center" style={{ fontSize: '20px', fontWeight: 600 }}>
            Application Form Auto-Fill
          </h4>

          <div className="space-y-4 mb-10">
            <div>
              <label className="text-white/60 text-sm mb-2 block">Full Name</label>
              <input
                type="text"
                value="John Smith"
                readOnly
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white/90 text-sm"
                style={{ background: 'rgba(30, 41, 59, 0.5)' }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/60 text-sm mb-2 block">Email</label>
                <input
                  type="email"
                  value="john@example.com"
                  readOnly
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white/90 text-sm"
                  style={{ background: 'rgba(30, 41, 59, 0.5)' }}
                />
              </div>
              <div>
                <label className="text-white/60 text-sm mb-2 block">Phone</label>
                <input
                  type="tel"
                  value="+1 (555) 123-4567"
                  readOnly
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white/90 text-sm"
                  style={{ background: 'rgba(30, 41, 59, 0.5)' }}
                />
              </div>
            </div>

            <div>
              <label className="text-white/60 text-sm mb-2 block">Cover Letter</label>
              <textarea
                value="Dear Hiring Manager,&#10;&#10;I am excited to apply for this position..."
                readOnly
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white/90 text-sm resize-none"
                style={{ background: 'rgba(30, 41, 59, 0.5)' }}
              />
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: 'rgba(178, 110, 255, 0.1)' }}>
              <svg className="w-5 h-5 text-[#c78fff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-[#c78fff] text-sm">All fields auto-filled from your profile</p>
            </div>
          </div>

          <button
            className="w-full px-8 py-5 rounded-xl bg-[#b26eff] text-white shadow-[0_0_60px_rgba(178,110,255,0.5)] hover:shadow-[0_0_80px_rgba(178,110,255,0.6)] transition-all"
            style={{ fontSize: '18px', fontWeight: 600 }}
          >
            Apply Instantly
          </button>
        </div>
      </div>
    </section>
  );
}
