export default function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-xl animate-float"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 420"
        className="h-auto w-full"
        role="img"
      >
        <defs>
          <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#eef5ef" />
          </linearGradient>
          <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1f7a4d" />
            <stop offset="100%" stopColor="#2f9e68" />
          </linearGradient>
        </defs>

        <rect x="36" y="48" width="568" height="324" rx="28" fill="url(#panel)" />
        <rect x="36" y="48" width="568" height="54" rx="28" fill="#155c39" />
        <rect x="36" y="78" width="568" height="24" fill="#155c39" />
        <circle cx="68" cy="75" r="7" fill="#f4c27a" />
        <circle cx="92" cy="75" r="7" fill="#9ad0b2" />
        <circle cx="116" cy="75" r="7" fill="#7eb6ff" />

        <rect x="70" y="128" width="210" height="18" rx="9" fill="#d9e4da" />
        <rect x="70" y="160" width="160" height="12" rx="6" fill="#e6efe8" />
        <rect x="70" y="188" width="240" height="96" rx="16" fill="#f7faf7" stroke="#d9e4da" />
        <rect x="88" y="210" width="120" height="10" rx="5" fill="#c8d6c3" />
        <rect x="88" y="230" width="180" height="10" rx="5" fill="#e6efe8" />
        <rect x="88" y="250" width="90" height="18" rx="9" fill="url(#accent)" />

        <rect x="340" y="128" width="230" height="210" rx="18" fill="#14231c" />
        <rect x="360" y="152" width="110" height="12" rx="6" fill="#2f9e68" />
        <rect x="360" y="180" width="190" height="10" rx="5" fill="#3a4a42" />
        <rect x="360" y="200" width="170" height="10" rx="5" fill="#3a4a42" />
        <rect x="360" y="220" width="150" height="10" rx="5" fill="#3a4a42" />
        <rect x="360" y="252" width="84" height="28" rx="10" fill="#1f7a4d" />
        <text
          x="372"
          y="271"
          fill="#ffffff"
          fontSize="12"
          fontFamily="system-ui, sans-serif"
        >
          Translate
        </text>

        <g className="origin-center">
          <g style={{ animation: "lang-drift 6s ease-in-out infinite" }}>
            <rect x="470" y="80" width="72" height="28" rx="14" fill="#ffffff" stroke="#c8d6c3" />
            <text x="490" y="99" fill="#155c39" fontSize="13" fontFamily="system-ui, sans-serif">
              FR
            </text>
          </g>
          <g style={{ animation: "lang-drift 7s ease-in-out infinite 0.4s" }}>
            <rect x="520" y="300" width="72" height="28" rx="14" fill="#ffffff" stroke="#c8d6c3" />
            <text x="540" y="319" fill="#155c39" fontSize="13" fontFamily="system-ui, sans-serif">
              JA
            </text>
          </g>
          <g style={{ animation: "lang-drift 5.5s ease-in-out infinite 0.8s" }}>
            <rect x="48" y="300" width="72" height="28" rx="14" fill="#ffffff" stroke="#c8d6c3" />
            <text x="68" y="319" fill="#155c39" fontSize="13" fontFamily="system-ui, sans-serif">
              DE
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
