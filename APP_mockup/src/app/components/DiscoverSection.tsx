export default function DiscoverSection() {
  const jobs = [
    {
      role: 'Senior Product Designer',
      company: 'Stripe',
      location: 'San Francisco, CA',
    },
    {
      role: 'Frontend Engineer',
      company: 'Linear',
      location: 'Remote',
    },
    {
      role: 'UX Researcher',
      company: 'Figma',
      location: 'New York, NY',
    },
  ];

  return (
    <section className="w-full max-w-[1400px] mx-auto px-16 py-24">
      <h2 className="text-center text-white mb-16" style={{ fontSize: '48px', fontWeight: 700 }}>
        Discover Jobs Automatically
      </h2>

      <div className="grid grid-cols-3 gap-6">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl backdrop-blur-md border border-white/10 hover:border-white/20 transition-all"
            style={{
              background: 'rgba(15, 23, 42, 0.5)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            <div className="mb-6">
              <div className="inline-block px-3 py-1 rounded-full text-xs mb-4"
                style={{
                  background: 'rgba(178, 110, 255, 0.15)',
                  color: '#c78fff',
                  fontWeight: 600
                }}>
                AI Match
              </div>
              <h3 className="text-white mb-2" style={{ fontSize: '20px', fontWeight: 600 }}>
                {job.role}
              </h3>
              <p className="text-white/60 mb-1" style={{ fontSize: '16px' }}>{job.company}</p>
              <p className="text-white/40" style={{ fontSize: '14px' }}>{job.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
