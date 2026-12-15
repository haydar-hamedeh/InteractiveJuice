import { BRAND, type Flavor } from "@/lib/flavors";

export function CupArt({ flavor, uid, className }: { flavor: Flavor; uid?: string; className?: string }) {
  const { id, liquid, theme } = flavor;
  const g = (n: string) => `${uid ?? id}-${n}`;

  return (
    <svg viewBox="0 0 400 600" className={className} aria-hidden>
      <defs>
        <linearGradient id={g("liq")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={liquid.top} />
          <stop offset="1" stopColor={liquid.bottom} />
        </linearGradient>
        <linearGradient id={g("shade")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.22" stopColor="#000" stopOpacity="0" />
          <stop offset="0.7" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id={g("dome")} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
        </radialGradient>
        <radialGradient id={g("cream")} cx="0.45" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor={liquid.cream} />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="578" rx="120" ry="14" fill="#000" opacity="0.18" />

      <path
        d="M58 230 C 20 240, 8 300, 30 330 C 40 300, 52 280, 74 268 Z"
        fill={liquid.top}
        opacity="0.85"
      />
      <path
        d="M342 250 C 385 262, 392 320, 368 352 C 360 320, 346 300, 326 290 Z"
        fill={liquid.bottom}
        opacity="0.85"
      />
      <circle cx="40" cy="352" r="7" fill={liquid.top} opacity="0.8" />
      <circle cx="372" cy="374" r="6" fill={liquid.bottom} opacity="0.8" />
      <circle cx="356" cy="230" r="4" fill={liquid.top} opacity="0.7" />

      <path d="M70 232 L330 232 L292 566 Q290 576 278 576 L122 576 Q110 576 108 566 Z" fill={`url(#${g("liq")})`} />
      <path d="M70 232 L330 232 L292 566 Q290 576 278 576 L122 576 Q110 576 108 566 Z" fill={`url(#${g("shade")})`} />

      <g opacity="0.35" fill="#fff">
        <rect x="120" y="300" width="48" height="44" rx="10" transform="rotate(-12 144 322)" />
        <rect x="222" y="360" width="52" height="46" rx="10" transform="rotate(14 248 383)" />
        <rect x="150" y="430" width="44" height="40" rx="9" transform="rotate(6 172 450)" />
      </g>
      <path d="M96 250 L114 250 L136 560 L126 560 Z" fill="#fff" opacity="0.35" />

      <g transform="translate(200 410)">
        <circle r="62" fill={theme.deep} />
        <circle r="62" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3" />
        <circle r="53" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M-8 -30 C -20 -40, -6 -52, 0 -40 C 6 -52, 20 -40, 8 -30 C 4 -26, -4 -26, -8 -30Z" fill={theme.accent} />
        <text
          y="8"
          textAnchor="middle"
          fill="#fff"
          fontSize="22"
          fontWeight="700"
          letterSpacing="3"
          fontFamily="var(--font-anton), sans-serif"
        >
          {BRAND}
        </text>
        <text y="30" textAnchor="middle" fill="#fff" fillOpacity="0.75" fontSize="7.5" letterSpacing="2" fontFamily="sans-serif">
          PRESSED FRESH
        </text>
      </g>

      <rect x="58" y="222" width="284" height="18" rx="9" fill="#fff" opacity="0.9" />

      <path d="M78 224 C 70 150, 130 96, 200 96 C 270 96, 330 150, 322 224 Z" fill={`url(#${g("cream")})`} />
      <path
        d="M96 200 C 130 160, 150 210, 182 170 C 210 136, 230 196, 262 160 C 284 138, 300 170, 306 196"
        fill="none"
        stroke={liquid.drizzle}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M118 138 C 150 160, 170 120, 206 140 C 236 156, 252 124, 280 140" fill="none" stroke={liquid.drizzle} strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      <path d="M74 226 C 64 130, 130 78, 200 78 C 270 78, 336 130, 326 226 Z" fill={`url(#${g("dome")})`} stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M118 120 C 140 98, 168 88, 196 86" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.7" />

      <rect x="214" y="-4" width="20" height="150" rx="6" fill={theme.deep} transform="rotate(8 224 70)" />
      <rect x="218" y="-4" width="5" height="150" rx="2.5" fill="#fff" opacity="0.25" transform="rotate(8 224 70)" />
    </svg>
  );
}
