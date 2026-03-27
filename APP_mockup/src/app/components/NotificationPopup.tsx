import { useState } from 'react';

export default function NotificationPopup() {
  const [isVisible, setIsVisible] = useState(true);
  const [isHoveringApply, setIsHoveringApply] = useState(false);
  const [isHoveringSkip, setIsHoveringSkip] = useState(false);

  if (!isVisible) return null;

  return (
    <div className="fixed top-8 right-8 z-50 animate-in slide-in-from-top-5 duration-500">
      <div
        className="w-[360px] rounded-2xl backdrop-blur-xl border border-white/10 overflow-hidden"
        style={{
          background: 'rgba(15, 23, 42, 0.7)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(178, 110, 255, 0.15)',
        }}
      >
        {/* Header */}
        <div className="p-6 pb-4 relative">
          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-5 right-5 w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/10 transition-all"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="text-white/40 hover:text-white/80 transition-colors"
            >
              <path
                d="M1 1L13 13M1 13L13 1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Icon and Title */}
          <div className="flex items-start gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(178, 110, 255, 0.2), rgba(199, 143, 255, 0.1))',
                border: '1px solid rgba(178, 110, 255, 0.3)',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="text-[#c78fff]"
              >
                <path
                  d="M10 2L12.5 7.5L18 8L14 12.5L15.5 18L10 15L4.5 18L6 12.5L2 8L7.5 7.5L10 2Z"
                  fill="currentColor"
                  opacity="0.9"
                />
              </svg>
            </div>

            <div className="flex-1 pt-1">
              <h3 className="text-white" style={{ fontSize: '16px', fontWeight: 600 }}>
                New Job Match Found
              </h3>
            </div>
          </div>

          {/* Badge */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className="px-2.5 py-1 rounded-full text-xs inline-flex items-center gap-1.5"
              style={{
                background: 'rgba(178, 110, 255, 0.15)',
                border: '1px solid rgba(178, 110, 255, 0.3)',
                color: '#c78fff',
                fontWeight: 600,
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
                <circle cx="6" cy="6" r="2" fill="currentColor" />
              </svg>
              AI Match 92%
            </span>
          </div>

          {/* Body Text */}
          <div className="space-y-2">
            <p className="text-white/90 text-sm leading-relaxed">
              <span style={{ fontWeight: 600 }}>Frontend Intern</span> at{' '}
              <span style={{ fontWeight: 600 }}>Google</span> matches your profile. Apply now?
            </p>
            <p className="text-white/50 text-xs">Auto-optimized CV ready</p>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex gap-3">
          {/* Primary Button */}
          <button
            onMouseEnter={() => setIsHoveringApply(true)}
            onMouseLeave={() => setIsHoveringApply(false)}
            className="flex-1 px-4 py-2.5 rounded-xl text-white text-sm transition-all"
            style={{
              background: isHoveringApply
                ? 'linear-gradient(135deg, #b26eff, #c78fff)'
                : '#b26eff',
              fontWeight: 600,
              boxShadow: isHoveringApply
                ? '0 8px 24px rgba(178, 110, 255, 0.4), 0 0 20px rgba(178, 110, 255, 0.3)'
                : '0 4px 12px rgba(178, 110, 255, 0.3)',
              transform: isHoveringApply ? 'translateY(-1px)' : 'translateY(0)',
            }}
          >
            Apply Now
          </button>

          {/* Secondary Button */}
          <button
            onMouseEnter={() => setIsHoveringSkip(true)}
            onMouseLeave={() => setIsHoveringSkip(false)}
            className="px-5 py-2.5 rounded-xl text-sm transition-all"
            style={{
              background: isHoveringSkip ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: isHoveringSkip ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
              fontWeight: 500,
            }}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
