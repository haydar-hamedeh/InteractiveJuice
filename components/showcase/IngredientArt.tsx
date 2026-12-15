import type { Ingredient } from "@/lib/flavors";

export function IngredientArt({ item, uid, className }: { item: Ingredient; uid: string; className?: string }) {
  const { kind, color, accent = "#ffffff" } = item;
  const id = (n: string) => `${uid}-${n}`;

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <radialGradient id={id("r")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.45" stopColor={color} stopOpacity="1" />
          <stop offset="1" stopColor={color} stopOpacity="1" />
        </radialGradient>
      </defs>

      {kind === "leaf" && (
        <g>
          <path d="M14 98 C 10 52, 46 14, 106 14 C 104 70, 70 106, 14 98 Z" fill={`url(#${id("r")})`} />
          <path d="M18 94 C 46 70, 70 48, 98 22" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}

      {kind === "ice" && (
        <g>
          <rect x="18" y="18" width="84" height="84" rx="18" fill={color} fillOpacity="0.55" stroke="#fff" strokeOpacity="0.9" strokeWidth="3" transform="rotate(12 60 60)" />
          <rect x="30" y="28" width="30" height="12" rx="6" fill="#fff" opacity="0.8" transform="rotate(12 60 60)" />
          <rect x="70" y="72" width="16" height="16" rx="5" fill="#fff" opacity="0.4" transform="rotate(12 60 60)" />
        </g>
      )}

      {kind === "slice" && (
        <g>
          <circle cx="60" cy="60" r="50" fill={color} />
          <circle cx="60" cy="60" r="42" fill={accent} />
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d="M60 60 L60 22 A38 38 0 0 1 86.9 33.1 Z"
              fill={color}
              opacity="0.55"
              transform={`rotate(${i * 45} 60 60)`}
              stroke={accent}
              strokeWidth="3"
            />
          ))}
          <circle cx="60" cy="60" r="6" fill={accent} />
        </g>
      )}

      {kind === "berry" && (
        <g>
          <path d="M60 104 C 24 96, 14 54, 34 34 C 46 24, 74 24, 86 34 C 106 54, 96 96, 60 104 Z" fill={`url(#${id("r")})`} />
          <path d="M42 30 L52 18 L60 28 L68 18 L78 30 L60 36 Z" fill={accent} />
          {[[44, 54], [62, 50], [76, 62], [50, 74], [68, 80], [58, 92]].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx="2" ry="3" fill="#fff" opacity="0.6" />
          ))}
        </g>
      )}

      {kind === "petal" && (
        <g>
          <path d="M60 106 C 20 84, 18 34, 60 14 C 102 34, 100 84, 60 106 Z" fill={`url(#${id("r")})`} transform="rotate(-24 60 60)" />
          <path d="M60 100 C 52 70, 54 44, 60 22" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" fill="none" transform="rotate(-24 60 60)" />
        </g>
      )}

      {kind === "cube" && (
        <g>
          <path d="M24 44 L60 26 L98 42 L98 82 L60 100 L24 82 Z" fill={color} />
          <path d="M24 44 L60 26 L98 42 L60 60 Z" fill="#fff" opacity="0.35" />
          <path d="M60 60 L98 42 L98 82 L60 100 Z" fill="#000" opacity="0.12" />
        </g>
      )}

      {kind === "sprig" && (
        <g>
          <path d="M60 112 C 58 80, 62 50, 60 10" stroke={accent} strokeWidth="4" fill="none" strokeLinecap="round" />
          {Array.from({ length: 7 }).map((_, i) => (
            <g key={i}>
              <ellipse cx="52" cy={20 + i * 11} rx="7" ry="5" fill={color} transform={`rotate(-30 52 ${20 + i * 11})`} />
              <ellipse cx="68" cy={24 + i * 11} rx="7" ry="5" fill={color} opacity="0.85" transform={`rotate(30 68 ${24 + i * 11})`} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
