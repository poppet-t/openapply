export default function TrackSection() {
  const stats = [
    { label: 'Applications', value: '127', change: '+12%' },
    { label: 'Responses', value: '43', change: '+8%' },
    { label: 'Interviews', value: '12', change: '+25%' },
  ];

  const applications = [
    { company: 'Google', position: 'Product Designer', status: 'Interview', date: 'Mar 20' },
    { company: 'Meta', position: 'UX Researcher', status: 'Applied', date: 'Mar 18' },
    { company: 'Apple', position: 'Design Lead', status: 'Response', date: 'Mar 15' },
    { company: 'Amazon', position: 'Senior Designer', status: 'Applied', date: 'Mar 12' },
  ];

  return (
    <section className="w-full max-w-[1240px] mx-auto px-16 py-24 mb-16">
      <h2 className="text-center text-white mb-16" style={{ fontSize: '48px', fontWeight: 700 }}>
        Track Your Progress
      </h2>

      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl backdrop-blur-md border border-white/10"
              style={{
                background: 'rgba(15, 23, 42, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              }}
            >
              <p className="text-white/60 text-sm mb-2">{stat.label}</p>
              <div className="flex items-end gap-3">
                <div className="text-white" style={{ fontSize: '36px', fontWeight: 700 }}>
                  {stat.value}
                </div>
                <div className="text-[#4ADE80] text-sm mb-2" style={{ fontWeight: 600 }}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Placeholder */}
        <div
          className="p-8 rounded-2xl backdrop-blur-md border border-white/10"
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <h4 className="text-white mb-6" style={{ fontSize: '18px', fontWeight: 600 }}>
            Application Activity
          </h4>
          <div className="h-48 rounded-xl border border-white/5 flex items-center justify-center" style={{ background: 'rgba(30, 41, 59, 0.3)' }}>
            <div className="flex items-end gap-2 h-32">
              {[40, 65, 45, 80, 55, 70, 85].map((height, index) => (
                <div
                  key={index}
                  className="w-8 rounded-t"
                  style={{
                    height: `${height}%`,
                    background: 'linear-gradient(to top, #b26eff, #c78fff)',
                    opacity: 0.8,
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div
          className="p-8 rounded-2xl backdrop-blur-md border border-white/10"
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <h4 className="text-white mb-6" style={{ fontSize: '18px', fontWeight: 600 }}>
            Recent Applications
          </h4>

          <div className="space-y-2">
            {applications.map((app, index) => (
              <div
                key={index}
                className="grid grid-cols-[2fr_2fr_1fr_1fr] gap-4 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all items-center"
                style={{ background: 'rgba(30, 41, 59, 0.3)' }}
              >
                <div>
                  <p className="text-white" style={{ fontSize: '15px', fontWeight: 600 }}>
                    {app.company}
                  </p>
                </div>
                <div>
                  <p className="text-white/80 text-sm">{app.position}</p>
                </div>
                <div>
                  <span
                    className="px-3 py-1 rounded-full text-xs inline-block"
                    style={{
                      background:
                        app.status === 'Interview'
                          ? 'rgba(34, 197, 94, 0.15)'
                          : app.status === 'Response'
                          ? 'rgba(234, 179, 8, 0.15)'
                          : 'rgba(148, 163, 184, 0.15)',
                      color:
                        app.status === 'Interview'
                          ? '#4ADE80'
                          : app.status === 'Response'
                          ? '#FACC15'
                          : '#94A3B8',
                      fontWeight: 600,
                    }}
                  >
                    {app.status}
                  </span>
                </div>
                <div>
                  <p className="text-white/40 text-sm">{app.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
