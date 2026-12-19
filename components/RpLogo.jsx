export default function RpLogo({ compact = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        role="img"
        aria-label="RP Royal Premium"
        className="h-10 w-10 shrink-0"
      >
        <defs>
          <linearGradient id="rp-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f8e6a5" />
            <stop offset=".48" stopColor="#d4af37" />
            <stop offset="1" stopColor="#97720a" />
          </linearGradient>
        </defs>
        <rect x="3" y="7" width="42" height="38" rx="12" fill="url(#rp-gold)" />
        <path
          d="M14 12l5-6 5 5 5-5 5 6"
          fill="none"
          stroke="#f8e6a5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="24"
          y="34"
          textAnchor="middle"
          fill="#060b1f"
          fontFamily="Georgia, serif"
          fontSize="21"
          fontWeight="700"
          letterSpacing="-1"
        >
          RP
        </text>
        <circle cx="37" cy="15" r="2" fill="#060b1f" />
      </svg>
      {!compact && (
        <span className="hidden font-serif text-xl font-semibold tracking-wide text-white sm:inline">
          Royal<span className="text-gold">Premium</span>
        </span>
      )}
    </span>
  );
}
