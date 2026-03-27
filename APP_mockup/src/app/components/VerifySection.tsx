export default function VerifySection() {
  const jobs = [
    { role: 'Product Manager', company: 'Airbnb', status: 'active' },
    { role: 'Data Scientist', company: 'Netflix', status: 'expiring' },
    { role: 'Backend Engineer', company: 'Uber', status: 'active' },
    { role: 'iOS Developer', company: 'Apple', status: 'removed' },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'rgba(34, 197, 94, 0.15)', color: '#4ADE80', text: 'Active' };
      case 'expiring':
        return { bg: 'rgba(234, 179, 8, 0.15)', color: '#FACC15', text: 'Expiring' };
      case 'removed':
        return { bg: 'rgba(239, 68, 68, 0.15)', color: '#F87171', text: 'Removed' };
      default:
        return { bg: 'rgba(148, 163, 184, 0.15)', color: '#94A3B8', text: 'Unknown' };
    }
  };

  return (
    <section className="w-full max-w-[1360px] mx-auto px-16 py-24">
      <h2 className="text-center text-white mb-16" style={{ fontSize: '48px', fontWeight: 700 }}>
        Verify & Filter Opportunities
      </h2>

      <div className="grid grid-cols-[300px_1fr] gap-6">
        {/* Filter Panel */}
        <div
          className="p-6 rounded-2xl backdrop-blur-md border border-white/10"
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <h4 className="text-white mb-6" style={{ fontSize: '18px', fontWeight: 600 }}>Filters</h4>

          <div className="space-y-6">
            <div>
              <label className="text-white/60 text-sm mb-2 block">Job Type</label>
              <div className="space-y-2">
                {['Full-time', 'Remote', 'Contract'].map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 rounded accent-[#b26eff]" />
                    <span className="text-white/80 text-sm">{type}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-white/60 text-sm mb-2 block">Salary Range</label>
              <input
                type="range"
                className="w-full accent-[#b26eff]"
              />
              <div className="flex justify-between text-xs text-white/40 mt-1">
                <span>$50k</span>
                <span>$200k+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Job List */}
        <div
          className="p-8 rounded-2xl backdrop-blur-md border border-white/10"
          style={{
            background: 'rgba(15, 23, 42, 0.5)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <div className="space-y-4">
            {jobs.map((job, index) => {
              const statusStyle = getStatusStyle(job.status);
              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all"
                  style={{ background: 'rgba(30, 41, 59, 0.3)' }}
                >
                  <div>
                    <h4 className="text-white mb-1" style={{ fontSize: '16px', fontWeight: 600 }}>
                      {job.role}
                    </h4>
                    <p className="text-white/60 text-sm">{job.company}</p>
                  </div>
                  <div
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                      background: statusStyle.bg,
                      color: statusStyle.color,
                      fontWeight: 600,
                    }}
                  >
                    {statusStyle.text}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
