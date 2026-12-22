import { useEffect, useRef } from 'react'
import { FourPointStar } from './BrandMarks'

interface OrbitLensProps {
  calibrating: boolean
  pulseKey: number
}

const CX = 300
const CY = 300

function polar(r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) }
}

export function OrbitLens({ calibrating, pulseKey }: OrbitLensProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  // Pause SMIL motion for reduced-motion users
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      const svg = svgRef.current
      if (!svg) return
      if (mq.matches) svg.pauseAnimations()
      else svg.unpauseAnimations()
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  // 9 stars = the 9 interstellar probes launched before the Sky Sea covered Solaris
  const nineStars = Array.from({ length: 9 }, (_, i) => {
    const p = polar(246, -112 + i * 28)
    return p
  })

  const ticks = Array.from({ length: 120 }, (_, i) => {
    const major = i % 10 === 0
    const mid = i % 5 === 0
    const p1 = polar(major ? 272 : mid ? 276 : 279, i * 3)
    const p2 = polar(286, i * 3)
    return { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, major }
  })

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 600 600"
      aria-hidden="true"
      className="h-full w-full overflow-visible select-none"
    >
      <defs>
        <radialGradient id="lens-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C5AE79" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#C5AE79" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#11141D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lens-disc" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#2C3446" stopOpacity="0.72" />
          <stop offset="70%" stopColor="#171B26" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#11141D" stopOpacity="0.95" />
        </radialGradient>
      </defs>

      {/* Dark lens disc */}
      <circle cx={CX} cy={CY} r="266" fill="url(#lens-disc)" />
      <circle cx={CX} cy={CY} r="240" fill="url(#lens-core-glow)" />

      {/* Outer fixed hairline rings */}
      <circle cx={CX} cy={CY} r="290" fill="none" stroke="rgba(239,236,228,0.22)" strokeWidth="1" />
      <circle cx={CX} cy={CY} r="262" fill="none" stroke="rgba(216,184,124,0.38)" strokeWidth="1" />
      <circle cx={CX} cy={CY} r="214" fill="none" stroke="rgba(239,236,228,0.12)" strokeWidth="1" />

      {/* Rotating degree ticks */}
      <g className="orbit-spin-slow" style={{ transformOrigin: '300px 300px' }}>
        {ticks.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.major ? '#C5AE79' : 'rgba(239,236,228,0.32)'}
            strokeWidth={t.major ? 1.6 : 1}
          />
        ))}
        <circle
          cx={CX}
          cy={CY}
          r="232"
          fill="none"
          stroke="rgba(239,236,228,0.2)"
          strokeWidth="1"
          strokeDasharray="2 8"
        />
      </g>

      {/* 9 Probe stars arc */}
      <g className="orbit-spin-reverse" style={{ transformOrigin: '300px 300px' }}>
        <path
          d="M 126 170 A 205 205 0 0 1 474 170"
          fill="none"
          stroke="rgba(216,184,124,0.25)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
      </g>
      {nineStars.map((p, i) => (
        <g key={i} transform={`translate(${p.x - 11}, ${p.y - 11})`} className="star-twinkle" style={{ animationDelay: `${i * 0.55}s` }}>
          <svg width="22" height="22" viewBox="0 0 24 24">
            <path
              d="M12 0C12.9 8.3 15.7 11.1 24 12C15.7 12.9 12.9 15.7 12 24C11.1 15.7 8.3 12.9 0 12C8.3 11.1 11.1 8.3 12 0Z"
              fill={i === 4 ? '#C5AE79' : 'rgba(239,236,228,0.85)'}
            />
          </svg>
        </g>
      ))}

      {/* Apollo–Soyuz style crossing orbital ellipses */}
      <g style={{ transformOrigin: '300px 300px', transform: `rotate(${calibrating ? 28 : 0}deg)`, transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <ellipse
          cx={CX}
          cy={CY}
          rx="282"
          ry="112"
          fill="none"
          stroke="rgba(216,184,124,0.34)"
          strokeWidth="1"
          transform={`rotate(-28 ${CX} ${CY})`}
        />
        <ellipse
          cx={CX}
          cy={CY}
          rx="282"
          ry="112"
          fill="none"
          stroke="rgba(239,236,228,0.2)"
          strokeWidth="1"
          transform={`rotate(34 ${CX} ${CY})`}
        />
      </g>

      {/* Crimson thread curve (命弦) */}
      <path
        d="M 24 418 C 120 300, 190 488, 306 342 C 396 226, 468 220, 576 128"
        fill="none"
        stroke="#D23642"
        strokeWidth="1.6"
        strokeOpacity="0.88"
      />
      <path
        d="M 24 418 C 120 300, 190 488, 306 342 C 396 226, 468 220, 576 128"
        fill="none"
        stroke="rgba(196,43,54,0.22)"
        strokeWidth="8"
      />

      {/* Travelling signal pulse along thread */}
      <circle r="3.6" fill="#F7F4EE">
        <animateMotion
          dur="8s"
          repeatCount="indefinite"
          path="M 24 418 C 120 300, 190 488, 306 342 C 396 226, 468 220, 576 128"
        />
      </circle>
      <circle r="9" fill="#D23642" opacity="0.35">
        <animateMotion
          dur="8s"
          repeatCount="indefinite"
          path="M 24 418 C 120 300, 190 488, 306 342 C 396 226, 468 220, 576 128"
        />
      </circle>

      {/* Crosshair axes */}
      <line x1={CX} y1="4" x2={CX} y2="26" stroke="#C5AE79" strokeWidth="1.4" />
      <line x1={CX} y1="574" x2={CX} y2="596" stroke="#C5AE79" strokeWidth="1.4" />
      <line x1="4" y1={CY} x2="26" y2={CY} stroke="#C5AE79" strokeWidth="1.4" />
      <line x1="574" y1={CY} x2="596" y2={CY} stroke="#C5AE79" strokeWidth="1.4" />

      {/* Calibration ripple ring */}
      {pulseKey > 0 && (
        <circle
          key={pulseKey}
          cx={CX}
          cy={CY}
          r="230"
          fill="none"
          stroke="#C5AE79"
          strokeWidth="1.5"
          style={{
            transformOrigin: '300px 300px',
            animation: 'calib-ring 1.2s cubic-bezier(0.22,1,0.36,1) forwards',
          }}
        />
      )}

      <style>{`
        @keyframes calib-ring {
          from { transform: scale(0.72); opacity: 0.95; }
          to { transform: scale(1.24); opacity: 0; }
        }
      `}</style>
    </svg>
  )
}

export { FourPointStar }
