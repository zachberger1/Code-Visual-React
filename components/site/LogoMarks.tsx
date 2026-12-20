/** Logo concepts drawn as SVG so they stay sharp at any size. */

/** `bare` drops the dark square behind the chip so it sits directly on the page. */
export function ChipMark({ className, bare = false }: { className?: string; bare?: boolean }) {
  const pinsX = [45, 65, 85];
  const pinsY = [50, 80];
  return (
    <svg viewBox="0 0 130 130" className={className} role="img" aria-label="Code Visual logo">
      {!bare && <rect width="130" height="130" rx="22" fill="#071027" />}
      <g stroke="#3b82f6" strokeWidth="2.5">
        {pinsX.map((x) => (
          <g key={x}>
            <line x1={x} y1="15" x2={x} y2="28" />
            <line x1={x} y1="102" x2={x} y2="115" />
          </g>
        ))}
        {pinsY.map((y) => (
          <g key={y}>
            <line x1="15" y1={y} x2="28" y2={y} />
            <line x1="102" y1={y} x2="115" y2={y} />
          </g>
        ))}
      </g>
      <g fill="#071027" stroke="#7dd3fc" strokeWidth="2">
        {pinsX.map((x) => (
          <g key={x}>
            <circle cx={x} cy="11" r="3.5" />
            <circle cx={x} cy="119" r="3.5" />
          </g>
        ))}
        {pinsY.map((y) => (
          <g key={y}>
            <circle cx="11" cy={y} r="3.5" />
            <circle cx="119" cy={y} r="3.5" />
          </g>
        ))}
      </g>
      <rect x="28" y="28" width="74" height="74" rx="9" fill="#0c1a3d" stroke="#3b82f6" strokeWidth="2.5" />
      <rect x="33.5" y="33.5" width="63" height="63" rx="5" fill="none" stroke="#60a5fa" strokeOpacity="0.4" />
      <g fill="#93c5fd">
        <circle cx="38" cy="38" r="2" />
        <circle cx="92" cy="38" r="2" />
        <circle cx="38" cy="92" r="2" />
        <circle cx="92" cy="92" r="2" />
      </g>
      <text x="65" y="62" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700" letterSpacing="1" fontFamily="var(--font-display), sans-serif">
        CODE
      </text>
      <text x="65" y="77" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="600" letterSpacing="1.5" fontFamily="var(--font-display), sans-serif">
        VISUAL
      </text>
      <text x="65" y="91" textAnchor="middle" fill="#60a5fa" fontSize="10" fontFamily="var(--font-geist-mono), monospace">
        &lt;/&gt;
      </text>
    </svg>
  );
}

/** Concept D (not in use). */
export function AppIconMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 130" className={className} role="img" aria-label="Code Visual logo">
      <defs>
        <linearGradient id="cv-app-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <g stroke="#3b82f6" strokeWidth="3">
        <line x1="10" y1="65" x2="22" y2="65" />
        <line x1="108" y1="65" x2="120" y2="65" />
        <line x1="65" y1="10" x2="65" y2="22" />
        <line x1="65" y1="108" x2="65" y2="120" />
      </g>
      <g fill="#071027" stroke="#7dd3fc" strokeWidth="2.5">
        <circle cx="7" cy="65" r="4" />
        <circle cx="123" cy="65" r="4" />
        <circle cx="65" cy="7" r="4" />
        <circle cx="65" cy="123" r="4" />
      </g>
      <rect x="22" y="22" width="86" height="86" rx="24" fill="url(#cv-app-grad)" />
      <rect x="22.5" y="22.5" width="85" height="85" rx="23.5" fill="none" stroke="#fff" strokeOpacity="0.25" />
      <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 50 L36 65 L50 80" />
        <path d="M70 46 L60 84" />
        <path d="M80 50 L94 65 L80 80" />
      </g>
    </svg>
  );
}
