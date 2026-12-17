
/** Dastaan mark: a gold lotus-mandala of twelve petals around a lantern dot. */
export function LogoMark({ size = 44 }: { size?: number }) {
  const id = "dastaan";
  const petals = Array.from({ length: 12 });
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9A7A34" />
          <stop offset=".4" stopColor="#EFD79A" />
          <stop offset=".65" stopColor="#C9A24B" />
          <stop offset="1" stopColor="#F4E6BC" />
        </linearGradient>
      </defs>
      <g fill={`url(#g${id})`}>
        {petals.map((_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 -14 C 7 -24, 7 -36, 0 -46 C -7 -36, -7 -24, 0 -14 Z" opacity={i % 2 ? 0.75 : 1} />
            <circle cx="0" cy="-48.5" r="1.6" opacity={i % 2 ? 0 : 0.9} />
          </g>
        ))}
        {petals.map((_, i) => (
          <path
            key={`s${i}`}
            transform={`rotate(${i * 30 + 15})`}
            d="M0 -12 C 3.5 -17, 3.5 -23, 0 -28 C -3.5 -23, -3.5 -17, 0 -12 Z"
            opacity=".55"
          />
        ))}
      </g>
      <circle r="9" fill="none" stroke={`url(#g${id})`} strokeWidth="1.4" />
      <circle r="4" fill={`url(#g${id})`} />
    </svg>
  );
}

export default function Logo({ size = 44, stacked = false }: { size?: number; stacked?: boolean }) {
  return (
    <span className={`logo ${stacked ? "logo--stacked" : ""}`}>
      <LogoMark size={size} />
      <span className="logo__text">
        <span className="logo__name">DASTAAN</span>
        <span className="logo__tag">A Tale of Spice</span>
      </span>
    </span>
  );
}
