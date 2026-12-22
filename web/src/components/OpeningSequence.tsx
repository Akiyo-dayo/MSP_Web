import { useEffect, useRef, useState } from 'react'
import markLight from '@/assets/spacetrek-mark-light.png'

interface OpeningSequenceProps {
  onFinish: () => void
}

const BOOT_MS = 1650

function starPos(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: 140 + radius * Math.cos(rad), y: 140 + radius * Math.sin(rad) }
}

const NINE_STARS = Array.from({ length: 9 }, (_, i) => starPos(-90 + i * 40, 122))

export function OpeningSequence({ onFinish }: OpeningSequenceProps) {
  const [phase, setPhase] = useState<'boot' | 'exit'>('boot')
  const [fastExit, setFastExit] = useState(false)
  const pctRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLSpanElement>(null)

  const exitingRef = useRef(false)
  const onFinishRef = useRef(onFinish)
  onFinishRef.current = onFinish

  const rafRef = useRef<number>(0)
  const timersRef = useRef<number[]>([])

  const startExit = (fast: boolean) => {
    if (exitingRef.current) return
    exitingRef.current = true
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    timersRef.current.forEach((id) => window.clearTimeout(id))
    document.documentElement.classList.add('intro-ready')
    setFastExit(fast)
    setPhase('exit')
    const id = window.setTimeout(() => onFinishRef.current(), fast ? 440 : 780)
    timersRef.current.push(id)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('intro-ready')
      onFinishRef.current()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let introAdded = false
    let lastStatus = ''
    const t0 = performance.now()

    const tick = (now: number) => {
      if (exitingRef.current) return
      const rawT = Math.min(1, (now - t0) / BOOT_MS)
      const eased = 1 - Math.pow(1 - rawT, 2.2)
      const pct = Math.round(eased * 100)
      if (pctRef.current) pctRef.current.textContent = String(pct).padStart(3, '0')
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`

      const status = rawT < 0.4 ? '正在接入拉海洛中继站…' : rawT < 0.86 ? '正在同步深空频率…' : '频率锁定 · 欢迎抵达'
      if (status !== lastStatus && statusRef.current) {
        statusRef.current.textContent = status
        lastStatus = status
      }

      if (!introAdded && rawT >= 0.85) {
        introAdded = true
        document.documentElement.classList.add('intro-ready')
      }

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        startExit(false)
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    const safety = window.setTimeout(() => startExit(true), 3800)
    timersRef.current.push(safety)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault()
        startExit(true)
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      timersRef.current.forEach((id) => window.clearTimeout(id))
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const edgeStyle = {
    background:
      'linear-gradient(180deg, rgba(210,54,66,0) 0%, rgba(210,54,66,0.85) 22%, #E8767E 50%, rgba(210,54,66,0.85) 78%, rgba(210,54,66,0) 100%)',
    boxShadow: '0 0 26px 2px rgba(210,54,66,0.55), 0 0 8px 0 rgba(223,201,146,0.35)',
  }

  return (
    <div
      role="region"
      aria-label="深空联合开场动画"
      className={`fixed inset-0 z-[80] select-none overflow-hidden ${
        phase === 'exit' ? `pointer-events-none ${fastExit ? 'splash-fast-exit' : ''}` : ''
      }`}
      onClick={() => startExit(true)}
    >
      {/* Left & right shutters — crimson light blades ride each inner edge off-screen */}
      <div
        aria-hidden="true"
        className="curtain-left absolute inset-y-0 left-0 z-10 w-[50.5%]"
        style={{
          background: 'radial-gradient(55% 50% at 100% 50%, rgba(197,174,121,0.09), rgba(11,14,20,0) 72%), #0B0E14',
          transform: phase === 'exit' ? 'translateX(-102%)' : 'translateX(0)',
        }}
      >
        <div
          className={`absolute inset-y-0 right-0 w-[2px] transition-opacity duration-300 ${
            phase === 'exit' ? 'opacity-100' : 'opacity-0'
          }`}
          style={edgeStyle}
        />
      </div>
      <div
        aria-hidden="true"
        className="curtain-right absolute inset-y-0 right-0 z-10 w-[50.5%]"
        style={{
          background: 'radial-gradient(55% 50% at 0% 50%, rgba(197,174,121,0.09), rgba(11,14,20,0) 72%), #0B0E14',
          transform: phase === 'exit' ? 'translateX(102%)' : 'translateX(0)',
        }}
      >
        <div
          className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-300 ${
            phase === 'exit' ? 'opacity-100' : 'opacity-0'
          }`}
          style={edgeStyle}
        />
      </div>

      {/* Faint sync hairline during boot — dissolves immediately on exit */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-1/2 z-20 w-px -translate-x-1/2 bg-[rgba(197,174,121,0.3)] transition-opacity duration-150 ${
          phase === 'exit' ? 'opacity-0' : 'opacity-60'
        }`}
      />

      {/* Brief aperture pulse at the moment of parting — gone in 0.6s, never lingers */}
      {phase === 'exit' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-28 -translate-x-1/2">
          <div
            className="seam-flash-glow absolute inset-0"
            style={{
              background:
                'radial-gradient(50% 50% at 50% 50%, rgba(223,201,146,0.24), rgba(210,54,66,0.1) 42%, transparent 74%)',
            }}
          />
          <div
            className="seam-flash-line absolute inset-y-[12%] left-1/2 ml-[-0.5px] w-px bg-gradient-to-b from-transparent via-[#E8CFC0] to-transparent"
            style={{ boxShadow: '0 0 18px 2px rgba(210,54,66,0.5)' }}
          />
        </div>
      )}

      {/* Foreground lockup & metadata */}
      <div
        className={`pointer-events-none relative z-20 flex h-full flex-col justify-between p-6 transition-all duration-300 sm:p-10 ${
          phase === 'exit' ? 'scale-[0.98] opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Top metadata */}
        <div className="flex items-center justify-between">
          <p className="text-xs tracking-[0.24em] text-stone">月弦阁 · 拉海洛中继</p>
          <p className="font-latin-italic text-lg text-gold sm:text-xl">Lahai-Roi · Solaris-3</p>
        </div>

        {/* Center emblem & titles */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="relative h-[210px] w-[210px] sm:h-[252px] sm:w-[252px]">
            <svg viewBox="0 0 280 280" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <circle cx="140" cy="140" r="108" fill="none" stroke="rgba(197,174,121,0.55)" strokeWidth="1" pathLength={100} className="splash-ring-draw" />
              <g style={{ transformOrigin: '140px 140px' }} className="orbit-spin-slow">
                <circle cx="140" cy="140" r="93" fill="none" stroke="rgba(197,174,121,0.32)" strokeWidth="1" strokeDasharray="3 6" />
              </g>
              {NINE_STARS.map((p, i) => (
                <g key={i} transform={`translate(${p.x} ${p.y})`}>
                  <g className="splash-star-pop" style={{ animationDelay: `${0.12 + i * 0.075}s` }}>
                    <path
                      d="M0 -7.5 C0.75 -2.2 2.2 -0.75 7.5 0 C2.2 0.75 0.75 2.2 0 7.5 C-0.75 2.2 -2.2 0.75 -7.5 0 C-2.2 -0.75 -0.75 -2.2 0 -7.5Z"
                      fill={i === 0 ? '#D23642' : '#DFC992'}
                    />
                  </g>
                </g>
              ))}
            </svg>

            {/* Centering wrapper handles translate; inner img handles scale */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <img src={markLight} alt="" width={120} height={120} className="splash-emblem-in h-[102px] w-[102px] object-contain sm:h-[122px] sm:w-[122px]" />
            </div>
          </div>

          <h2 className="splash-fade-up mt-8 pl-[0.4em] font-serif text-3xl font-semibold tracking-[0.4em] text-pearl sm:text-4xl" style={{ animationDelay: '0.35s' }}>
            深空联合
          </h2>
          <p className="splash-fade-up mt-2.5 font-latin-italic text-xl text-gold sm:text-2xl" style={{ animationDelay: '0.5s' }}>
            Spacetrek Collective
          </p>
          <p className="splash-fade-up mt-7 font-mono text-[11px] tracking-[0.14em] text-stone" style={{ animationDelay: '0.65s' }}>
            <span ref={statusRef}>正在接入拉海洛中继站…</span>
          </p>
        </div>

        {/* Bottom metadata & skip */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span ref={pctRef} className="font-num text-5xl font-medium leading-none text-gold sm:text-6xl">000</span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-stone">SYNC</span>
            </div>
            <p className="mt-2 hidden font-mono text-[10px] tracking-[0.14em] text-stone sm:block">点击画面任意处立即进入</p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              startExit(true)
            }}
            className="btn-pill btn-outline-gold pointer-events-auto min-h-[44px] px-5 text-xs"
          >
            跳过开场
          </button>
        </div>
      </div>

      {/* Bottom hairline progress */}
      <div className="absolute inset-x-0 bottom-0 z-30 h-[2px] bg-[rgba(197,174,121,0.14)]" aria-hidden="true">
        <div ref={barRef} className="h-full origin-left bg-gold" style={{ transform: 'scaleX(0)' }} />
      </div>
    </div>
  )
}
