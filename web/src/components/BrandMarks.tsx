export function FourPointStar({ className = '', size = 16 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0C12.9 8.3 15.7 11.1 24 12C15.7 12.9 12.9 15.7 12 24C11.1 15.7 8.3 12.9 0 12C8.3 11.1 11.1 8.3 12 0Z" />
    </svg>
  )
}

export function Crosshair({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`reg-cross ${className}`} />
}

/** 6 bespoke luminous astronomical schematics on dark ground (gold + pearl + crimson thread) */
export function ModuleArtwork({ index }: { index: number }) {
  const pearl = '#EFECE4'
  const gold = '#C5AE79'
  const crimson = '#D8424E'
  const soft = 'rgba(239,236,228,0.25)'
  const faint = 'rgba(197,174,121,0.12)'
  const plate = '#11151E'

  return (
    <svg viewBox="0 0 560 240" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`mglow-${index}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C5AE79" stopOpacity="0.14" />
          <stop offset="65%" stopColor="#C5AE79" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#C5AE79" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="280" cy="120" rx="230" ry="115" fill={`url(#mglow-${index})`} />

      {/* Delicate orbital arcs */}
      <circle cx="280" cy="120" r="102" fill="none" stroke={faint} strokeWidth="1" strokeDasharray="2 6" />
      <ellipse cx="280" cy="120" rx="252" ry="78" fill="none" stroke={faint} strokeWidth="1" transform="rotate(-8 280 120)" />

      {/* Corner registration ticks */}
      <g stroke={gold} strokeOpacity="0.45" strokeWidth="1">
        <path d="M14 22V14H22M538 14H546V22M546 218V226H538M22 226H14V218" fill="none" />
      </g>

      {index === 0 && (
        <g>
          {Array.from({ length: 41 }).map((_, i) => {
            const t = (i - 20) / 20
            const h = Math.cos(t * 2.4) * Math.exp(-t * t * 2.2) * 54
            return (
              <line
                key={i}
                x1={170 + i * 5.5}
                y1={120 - Math.abs(h)}
                x2={170 + i * 5.5}
                y2={120 + Math.abs(h)}
                stroke={i >= 18 && i <= 22 ? crimson : i % 3 === 0 ? gold : 'rgba(239,236,228,0.5)'}
                strokeWidth={i >= 18 && i <= 22 ? 2.8 : 1.8}
                strokeLinecap="round"
              />
            )
          })}
          <path d="M74 120 C 150 30, 410 210, 486 120" fill="none" stroke={crimson} strokeWidth="1.5" />
          <circle cx="74" cy="120" r="7" fill={plate} stroke={pearl} strokeWidth="1.6" />
          <circle cx="486" cy="120" r="7" fill={crimson} />
          <circle cx="280" cy="120" r="3.5" fill={gold} />
        </g>
      )}

      {index === 1 && (
        <g>
          <rect x="104" y="40" width="140" height="150" rx="2" fill={plate} stroke={faint} transform="rotate(-7 174 115)" />
          <rect x="124" y="38" width="140" height="150" rx="2" fill={plate} stroke={gold} strokeOpacity="0.7" strokeWidth="1.3" transform="rotate(4 194 113)" />
          <circle cx="196" cy="92" r="22" fill="none" stroke={crimson} strokeWidth="1.8" />
          <path d="M160 156 C 160 128, 232 128, 232 156" fill="none" stroke={pearl} strokeOpacity="0.85" strokeWidth="1.6" />
          <g stroke={soft} strokeWidth="1.2">
            <line x1="328" y1="66" x2="468" y2="66" />
            <line x1="328" y1="108" x2="468" y2="108" />
            <line x1="328" y1="150" x2="468" y2="150" />
          </g>
          <circle cx="380" cy="66" r="7" fill={crimson} />
          <circle cx="432" cy="108" r="7" fill={pearl} />
          <circle cx="348" cy="150" r="7" fill={gold} />
        </g>
      )}

      {index === 2 && (
        <g>
          <g transform="translate(176 118)">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1="0" y1="-78" x2="55" y2="-27" stroke={gold} strokeOpacity="0.65" strokeWidth="1.3" transform={`rotate(${i * 45})`} />
            ))}
            <circle r="78" fill="none" stroke={gold} strokeWidth="1.4" />
            <circle r="27" fill="none" stroke={crimson} strokeWidth="1.8" />
          </g>
          <g transform="translate(398 122)" fill="none" stroke={gold} strokeWidth="1.3">
            <ellipse cx="0" cy="50" rx="60" ry="17" />
            <ellipse cx="0" cy="50" rx="38" ry="10" stroke={crimson} strokeDasharray="3 3" strokeWidth="1.1" />
            <path d="M-36 -50 L0 -67 L36 -50 V14 L0 30 L-36 14 Z" fill={plate} />
            <path d="M-36 -50 L0 -33 L36 -50 M0 -33 V30" strokeOpacity="0.8" />
            <circle cx="0" cy="-10" r="12" stroke={crimson} strokeWidth="1.5" />
            <line x1="-19" y1="-10" x2="19" y2="-10" stroke={crimson} strokeWidth="1.1" />
            <line x1="0" y1="-29" x2="0" y2="9" stroke={crimson} strokeWidth="1.1" />
          </g>
        </g>
      )}

      {index === 3 && (
        <g>
          <g transform="translate(192 118)">
            <circle r="80" fill="none" stroke={gold} strokeWidth="1.3" />
            <circle r="52" fill="none" stroke={soft} strokeWidth="1" />
            <circle r="26" fill="none" stroke={soft} strokeWidth="1" />
            <line x1="-86" y1="0" x2="86" y2="0" stroke={soft} strokeWidth="1" />
            <line x1="0" y1="-86" x2="0" y2="86" stroke={soft} strokeWidth="1" />
            <path d="M0 0 L56 -56 A79.2 79.2 0 0 1 79 0 Z" fill="rgba(216,66,78,0.18)" stroke={crimson} strokeWidth="1.2" />
            <circle cx="42" cy="-32" r="4.5" fill={crimson} />
            <circle cx="-36" cy="24" r="3.5" fill={gold} />
          </g>
          {[
            [356, 74], [394, 74], [375, 107], [432, 74], [413, 107], [356, 140], [394, 140], [451, 107],
          ].map(([cx, cy], i) => (
            <polygon
              key={i}
              points={`${cx},${cy - 19} ${cx + 16.5},${cy - 9.5} ${cx + 16.5},${cy + 9.5} ${cx},${cy + 19} ${cx - 16.5},${cy + 9.5} ${cx - 16.5},${cy - 9.5}`}
              fill={i === 2 || i === 5 ? crimson : plate}
              fillOpacity={i === 2 || i === 5 ? 0.85 : 1}
              stroke={gold}
              strokeWidth="1.2"
              strokeOpacity={i === 2 || i === 5 ? 0 : 0.5}
            />
          ))}
        </g>
      )}

      {index === 4 && (
        <g>
          <g transform="translate(158 148)">
            <line x1="0" y1="0" x2="0" y2="-34" stroke={pearl} strokeWidth="2" />
            <circle cx="0" cy="-42" r="7" fill={crimson} />
            {[26, 44, 62].map((r) => (
              <path key={r} d={`M ${-r * 0.7} ${-42 - r * 0.7} A ${r} ${r} 0 0 1 ${r * 0.7} ${-42 - r * 0.7}`} fill="none" stroke={gold} strokeWidth="1.4" strokeOpacity={r === 26 ? 0.95 : 0.45} />
            ))}
            <path d="M-32 32 L0 -6 L32 32" fill="none" stroke={pearl} strokeWidth="1.6" />
          </g>
          <rect x="264" y="72" width="240" height="82" rx="40" fill={plate} stroke={gold} strokeOpacity="0.7" strokeWidth="1.3" />
          <path d="M374 96 L398 113 L374 130 Z" fill={crimson} />
          <line x1="282" y1="184" x2="486" y2="184" stroke={soft} strokeWidth="1" />
          {[292, 332, 392, 436, 470].map((x, i) => (
            <line key={i} x1={x} y1={177} x2={x} y2={191} stroke={i === 2 ? crimson : gold} strokeWidth={i === 2 ? 2.5 : 1.2} />
          ))}
        </g>
      )}

      {index === 5 && (
        <g>
          <g stroke={soft} strokeWidth="1.5" fill="none">
            <path d="M118 120 C 170 120, 170 60, 230 60" />
            <path d="M118 120 C 170 120, 170 120, 230 120" stroke={crimson} strokeWidth="1.8" />
            <path d="M118 120 C 170 120, 170 180, 230 180" />
            <path d="M268 60 C 320 60, 320 34, 380 34" />
            <path d="M268 60 C 320 60, 320 90, 380 90" />
            <path d="M268 120 C 320 120, 320 150, 380 150" stroke={crimson} />
          </g>
          <circle cx="108" cy="120" r="10" fill={gold} />
          {[60, 120, 180].map((y, i) => (
            <rect key={y} x={230} y={y - 10} width="38" height="20" rx="10" fill={i === 1 ? crimson : plate} stroke={i === 1 ? crimson : gold} strokeWidth="1.3" />
          ))}
          {[[380, 34], [380, 90], [380, 150]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="7" fill={i === 2 ? crimson : plate} stroke={gold} strokeWidth="1.4" />
          ))}
          <path d="M478 54 L508 67 V100 C508 122 478 138 478 138 C478 138 448 122 448 100 V67 Z" fill="none" stroke={gold} strokeWidth="1.5" />
          <path d="M466 95 L475 104 L492 85" fill="none" stroke={crimson} strokeWidth="2.2" />
        </g>
      )}

      {/* Quiet caption line */}
      <line x1="36" y1="222" x2="88" y2="222" stroke={gold} strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="524" cy="222" r="2.5" fill={crimson} />
    </svg>
  )
}
