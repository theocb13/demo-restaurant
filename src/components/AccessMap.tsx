// Plan d'accès illustratif (adresse fictive) : SVG léger, aucune carte externe à charger.
export default function AccessMap({ label, landmarks }: { label: string; landmarks: [string, string] }) {
  return (
    <figure className="relative overflow-hidden frame bg-ardoise">
      <svg viewBox="0 0 600 420" className="block h-auto w-full" role="img" aria-label={`Plan d'accès illustratif : ${label}`}>
        <rect width="600" height="420" fill="#142629" />
        {/* mer */}
        <path d="M0 330 C120 300 220 350 330 322 S520 300 600 316 V420 H0Z" fill="#0f3a3f" />
        <path d="M0 352 C140 330 230 372 340 348 S520 330 600 342" fill="none" stroke="#1d5058" strokeWidth="2" />
        {/* parc */}
        <rect x="70" y="60" width="130" height="90" rx="4" fill="#1a3530" />
        <circle cx="105" cy="95" r="10" fill="#24453d" />
        <circle cx="150" cy="118" r="13" fill="#24453d" />
        <circle cx="175" cy="84" r="8" fill="#24453d" />
        {/* îlots */}
        <g fill="#1b3134">
          <rect x="230" y="60" width="120" height="90" rx="2" />
          <rect x="380" y="60" width="150" height="90" rx="2" />
          <rect x="70" y="180" width="130" height="100" rx="2" />
          <rect x="230" y="180" width="120" height="100" rx="2" />
          <rect x="380" y="180" width="150" height="100" rx="2" />
        </g>
        {/* rues */}
        <g stroke="#2c4649" strokeLinecap="round">
          <path d="M40 165 H570" strokeWidth="16" />
          <path d="M215 30 V300" strokeWidth="12" />
          <path d="M365 30 V300" strokeWidth="12" />
          <path d="M40 295 C200 290 400 300 570 292" strokeWidth="14" />
          <path d="M545 30 V300" strokeWidth="8" />
        </g>
        <path d="M60 165 H560" stroke="#3d585b" strokeWidth="1.5" strokeDasharray="6 8" />
        {/* légendes */}
        <g fontFamily="ui-sans-serif, system-ui" fontSize="13" fill="#c9a25a" fontWeight="600" letterSpacing="1.5">
          <text x="85" y="140">PARC</text>
          <text x="250" y="380">{landmarks[1].toUpperCase()}</text>
          <text x="392" y="250">{landmarks[0].toUpperCase()}</text>
        </g>
        {/* parking */}
        <g transform="translate(232 196)">
          <rect width="26" height="26" rx="6" fill="#c9a25a" />
          <text x="13" y="19" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="16" fontWeight="700" fill="#0c1a1d">P</text>
        </g>
        {/* repère */}
        <g transform="translate(365 165)">
          <circle r="34" fill="#c9a25a" opacity="0.15">
            <animate attributeName="r" values="18;38;18" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.35;0;0.35" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path d="M0 0 C-14 -18 -20 -26 -20 -38 a20 20 0 0 1 40 0 c0 12 -6 20 -20 38Z" fill="#c9a25a" />
          <circle cy="-38" r="7" fill="#0c1a1d" />
        </g>
      </svg>
      <figcaption className="absolute top-4 left-4 smallcaps bg-nuit/90 px-3 py-2 text-[0.65rem] text-ecume">{label}</figcaption>
    </figure>
  );
}
