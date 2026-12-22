import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Crosshair, RefreshCw } from 'lucide-react'
import chisaSprite from '@/assets/chisa-sprite.webp'
import { OrbitLens } from '@/components/OrbitLens'
import { FourPointStar } from '@/components/BrandMarks'
import { useToast } from '@/components/Toasts'
import { useClockText } from '@/hooks/useReveal'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import type { AccountSummary, AccountsState } from '@/lib/api'

interface HeroProps {
  summary: AccountSummary | null
  accountsState: AccountsState
  onRefreshAccounts: () => void
  onOpenDrawer: () => void
  onOpenGuide: () => void
}

const HIGHLIGHTS = ['低延迟多轮对话', 'AI 图像生成', '人设可定制', '稳定运行与状态可视化']

const MARQUEE_ITEMS = [
  { en: 'Spacetrek Collective', cn: '深空联合' },
  { en: 'Startorch Academy', cn: '星炬学院' },
  { en: 'Lahai-Roi Relay', cn: '拉海洛中继站' },
  { en: 'Relay Station', cn: '月弦阁中继站' },
]

export function Hero({
  summary,
  accountsState,
  onRefreshAccounts,
  onOpenDrawer,
  onOpenGuide,
}: HeroProps) {
  const { pushToast } = useToast()
  const clock = useClockText()
  const [calibrating, setCalibrating] = useState(false)
  const [pulseKey, setPulseKey] = useState(0)
  const [freqText, setFreqText] = useState('1420.4058')
  const stageRef = useRef<HTMLDivElement>(null)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const timerRefs = useRef<number[]>([])

  const handleCalibrate = () => {
    if (calibrating) return
    setCalibrating(true)
    setPulseKey((k) => k + 1)
    setFreqText('-----')
    timerRefs.current.forEach((id) => window.clearInterval(id))
    const id = window.setInterval(() => {
      setFreqText((Math.random() * 120 + 1360).toFixed(4))
    }, 70)
    timerRefs.current.push(id)
    window.setTimeout(() => {
      window.clearInterval(id)
      setFreqText('1420.4058')
      setCalibrating(false)
      pushToast('频率已校准 · 拉海洛中继链路稳定')
      onRefreshAccounts()
    }, 1350)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    const el = stageRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setParallax({ x: nx * 14, y: ny * 10 })
  }

  const ratio = summary ? summary.ratio : 0
  const circumference = 2 * Math.PI * 26

  const previewPills = summary
    ? [...summary.okList, ...summary.downService].slice(0, 4)
    : []

  return (
    <>
      <section id="top" className="relative overflow-hidden pt-[80px]">
        <div className="hero-space-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="shell grid grid-cols-1 items-center gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-28 lg:pt-14">
          {/* Copy column */}
          <div className="lg:col-span-6 lg:pr-4">
            <div className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2.5">
                <FourPointStar size={11} className="text-gold" />
                <span className="text-xs font-medium tracking-[0.26em] text-gold">深空联合 · 拉海洛中继</span>
              </span>
              <span className="h-3 w-px bg-[rgba(197,174,121,0.35)]" aria-hidden="true" />
              <span className="font-latin-italic text-xl leading-none text-stone">Spacetrek Collective</span>
            </div>

            <h1 className="mt-8 font-serif text-[clamp(2.5rem,5vw,4.55rem)] font-bold leading-[1.2] tracking-[0.015em] text-pearl">
              <span className="line-mask">
                <span>让群聊 AI 体验，</span>
              </span>
              <span className="line-mask d2">
                <span>
                  抵达更远的
                  <span className="relative inline-block text-gold">
                    群星
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1 left-0 h-3 w-full overflow-visible"
                    >
                      <path
                        d="M2 8 C 60 2, 140 11, 198 4"
                        pathLength={900}
                        fill="none"
                        stroke="#D23642"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        className="thread-underline"
                      />
                    </svg>
                  </span>
                  。
                </span>
              </span>
            </h1>

            <p className="hero-fade hf-d1 mt-8 max-w-[54ch] text-[16px] leading-[1.85] text-stone sm:text-[17px]">
              <span className="font-medium text-pearl">实时对话</span>、
              <span className="font-medium text-pearl">图像生成</span>、
              <span className="font-medium text-pearl">可定制人设</span>
              与群管理能力——以深空联合的频率标准，覆盖日常群聊与多场景使用。
            </p>

            <div aria-label="核心亮点" className="hero-fade hf-d2 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5">
              {HIGHLIGHTS.map((h) => (
                <span key={h} className="inline-flex items-center gap-2 text-[13px] tracking-wide text-stone">
                  <FourPointStar size={8} className="text-gold" />
                  {h}
                </span>
              ))}
            </div>

            <div className="hero-fade hf-d3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href={EXTERNAL_LINKS.qqGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-gold"
              >
                立即入群体验
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#pricing" className="btn-pill btn-outline-gold">
                查看价格
                <ArrowDown className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex min-h-[52px] items-center gap-1.5 px-2 text-sm text-stone transition-colors hover:text-gold"
              >
                功能指南
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="hero-fade hf-d4 mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone">
              <span className="tracking-wider">常态部署 · 群聊与私聊均可使用</span>
              <span className="text-gold">·</span>
              <span className="font-mono text-[11px] tnum">{clock}</span>
            </p>
          </div>

          {/* Visual column */}
          <div className="relative lg:col-span-6">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setParallax({ x: 0, y: 0 })}
              className="relative mx-auto aspect-square w-full max-w-[590px]"
            >
              <div className="absolute inset-0">
                <OrbitLens calibrating={calibrating} pulseKey={pulseKey} />
              </div>

              <div
                className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
                style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
              >
                <img
                  src={chisaSprite}
                  alt="鸣潮星炬学院角色千咲官方立绘"
                  width={1500}
                  height={1559}
                  fetchPriority="high"
                  decoding="async"
                  className="chisa-float absolute bottom-[2%] left-0 right-0 mx-auto h-[94%] w-auto max-w-none object-contain drop-shadow-[0_34px_60px_rgba(0,0,0,0.65)]"
                />
              </div>

              {/* Quiet lens label */}
              <div className="pointer-events-none absolute left-[4%] top-[4%] hidden sm:block">
                <p className="font-serif text-sm font-semibold tracking-[0.2em] text-gold">引日透镜</p>
                <p className="mt-0.5 font-latin-italic text-base leading-none text-stone">Solis Lens</p>
              </div>

              {/* Frequency readout + calibrate control */}
              <div className="absolute right-[2%] top-[3%] z-20 flex flex-col items-end gap-2.5 sm:right-[4%]">
                <div className="rounded-xl border border-[rgba(197,174,121,0.2)] bg-[rgba(13,16,22,0.75)] px-3 py-2 text-right backdrop-blur-md">
                  <p className="font-mono text-[9px] tracking-widest text-stone">FREQ · MHz</p>
                  <p className={`font-mono text-xs font-medium tnum ${calibrating ? 'text-crimson-text' : 'text-gold'}`}>
                    {freqText}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCalibrate}
                  disabled={calibrating}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[rgba(197,174,121,0.35)] bg-[rgba(13,16,22,0.78)] px-3.5 text-xs text-gold backdrop-blur-md transition-colors hover:bg-gold hover:text-[#11141B] disabled:cursor-wait disabled:opacity-80"
                >
                  <Crosshair className={`h-3.5 w-3.5 ${calibrating ? 'animate-spin' : ''}`} />
                  {calibrating ? '锁定中' : '校准频率'}
                </button>
              </div>
            </div>

            {/* Live Node Status Widget — floating glass */}
            <div className="relative z-20 mx-auto mt-4 w-full max-w-[480px] lg:absolute lg:-bottom-6 lg:left-0 lg:mx-0 lg:mt-0 lg:w-[400px]">
              <div className="rounded-2xl border border-[rgba(197,174,121,0.22)] bg-[rgba(16,20,28,0.8)] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-14 w-14 shrink-0">
                    <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
                      <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(197,174,121,0.15)" strokeWidth="2.5" />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke={!summary ? 'rgba(197,174,121,0.4)' : ratio >= 0.8 ? '#C5AE79' : '#E3B34B'}
                        strokeWidth="2.5"
                        strokeDasharray={circumference}
                        strokeDashoffset={summary ? circumference * (1 - ratio) : circumference}
                        style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)' }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-medium text-pearl tnum">
                      {summary ? `${summary.ok}/${summary.total}` : '--/--'}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-gold">NODE STATUS · 节点频率</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone" title={summary ? summary.desc : undefined}>
                      {accountsState.error
                        ? '节点状态暂时无法获取'
                        : accountsState.loading && !summary
                          ? '正在同步频率...'
                          : summary
                            ? summary.desc
                            : '等待同步'}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {accountsState.error && (
                      <button
                        type="button"
                        onClick={onRefreshAccounts}
                        aria-label="重新同步节点状态"
                        title="重新同步"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-pearl transition-colors hover:border-gold hover:text-gold"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onOpenDrawer}
                      className="min-h-[38px] rounded-full border border-[rgba(197,174,121,0.32)] px-3.5 text-xs text-pearl transition-colors hover:border-gold hover:text-gold"
                    >
                      节点明细
                    </button>
                  </div>
                </div>

                {previewPills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/5 pt-3">
                    {previewPills.map((a, i) => (
                      <span key={`${a.name}-${i}`} className="inline-flex max-w-[110px] items-center gap-1.5 text-[11px] text-stone">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.status === 'ok' ? 'bg-signal-ok' : 'bg-signal-warn'}`} />
                        <span className="truncate">{a.name || '节点'}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet hairline marquee on continuous dark ground */}
      <div className="marquee-band overflow-hidden border-y border-[rgba(197,174,121,0.14)] py-5" aria-label="深空联合主题标语">
        <div className="marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1 ? 'true' : undefined}>
              {MARQUEE_ITEMS.map((item, i) => (
                <span key={`${half}-${i}`} className="flex items-center gap-8 pr-8">
                  <span className="font-latin-italic text-2xl leading-none text-gold">{item.en}</span>
                  <span className="text-xs tracking-[0.26em] text-stone">{item.cn}</span>
                  <FourPointStar size={10} className="text-[rgba(197,174,121,0.6)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
