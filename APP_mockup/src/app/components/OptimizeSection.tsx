export default function OptimizeSection() {
  const suggestions = [
    { text: 'Add quantifiable metrics to achievements', priority: 'high' },
    { text: 'Include relevant keywords for ATS', priority: 'medium' },
    { text: 'Expand on leadership experience', priority: 'high' },
    { text: 'Update technical skills section', priority: 'low' },
  ];

  return (
    <section className="w-full max-w-[1320px] mx-auto px-16 py-24">
      <h2 className="text-center text-white mb-16" style={{ fontSize: '48px', fontWeight: 700 }}>
        Optimize Your Profile
      </h2>

      <div className="grid grid-cols-2 gap-8">
        {/* CV Preview */}
        <div
          className="p-8 rounded-2xl backdrop-blur-md border border-white/10"
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white" style={{ fontSize: '18px', fontWeight: 600 }}>CV Analysis</h4>
              <div className="flex items-center gap-2">
                <div className="text-[#b26eff]" style={{ fontSize: '32px', fontWeight: 700 }}>82</div>
                <div className="text-white/40 text-sm">/100</div>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#b26eff] to-[#c78fff]" style={{ width: '82%' }}></div>
            </div>
          </div>

          <div
            className="p-6 rounded-xl border border-white/5"
            style={{ background: 'rgba(30, 41, 59, 0.3)' }}
          >
            <div className="mb-4">
              <h5 className="text-white mb-1" style={{ fontSize: '20px', fontWeight: 600 }}>John Smith</h5>
              <p className="text-white/60 text-sm">Senior Product Designer</p>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-white/80 text-sm mb-1" style={{ fontWeight: 600 }}>Experience</p>
                <p className="text-white/50 text-xs">5+ years in product design</p>
              </div>
              <div>
                <p className="text-white/80 text-sm mb-1" style={{ fontWeight: 600 }}>Skills</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Figma', 'React', 'UX Research'].map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded text-xs"
                      style={{ background: 'rgba(178, 110, 255, 0.15)', color: '#c78fff' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Suggestions */}
        <div
          className="p-8 rounded-2xl backdrop-blur-md border border-white/10"
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <h4 className="text-white mb-6" style={{ fontSize: '18px', fontWeight: 600 }}>AI Suggestions</h4>

          <div className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all"
                style={{ background: 'rgba(30, 41, 59, 0.3)' }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#b26eff]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#b26eff]"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-white/90 text-sm">{suggestion.text}</p>
                    <span
                      className="inline-block mt-2 px-2 py-0.5 rounded text-xs"
                      style={{
                        background:
                          suggestion.priority === 'high'
                            ? 'rgba(239, 68, 68, 0.15)'
                            : suggestion.priority === 'medium'
                            ? 'rgba(234, 179, 8, 0.15)'
                            : 'rgba(148, 163, 184, 0.15)',
                        color:
                          suggestion.priority === 'high'
                            ? '#F87171'
                            : suggestion.priority === 'medium'
                            ? '#FACC15'
                            : '#94A3B8',
                      }}
                    >
                      {suggestion.priority}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
