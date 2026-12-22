import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight, ArrowUpRight, Copy } from 'lucide-react'
import { FourPointStar, ModuleArtwork } from '@/components/BrandMarks'
import { ALL_GUIDE_ITEMS } from '@/lib/guideData'
import { useToast } from '@/components/Toasts'
import { Link } from '@/lib/router'

export interface GuideFilterTarget {
  query?: string
  category?: string
}

interface FeaturesProps {
  onOpenGuide: (target?: GuideFilterTarget) => void
}

interface ModuleConfig {
  code: string
  title: string
  en: string
  desc: string
  sourcePlugins: string[]
  maxCommands: number
  onePerPlugin: boolean
  extraTags?: string[]
  filterLabel: string
  filter: GuideFilterTarget
}

const MODULES: ModuleConfig[] = [
  {
    code: 'MODULE-01',
    title: '实时应答',
    en: 'LLM Dialogue',
    desc: '基于高性能 LLM 模型，支持多轮会话，拥有持久化记忆，响应迅速',
    sourcePlugins: ['AI对话', 'AI解释'],
    maxCommands: 4,
    onePerPlugin: false,
    filterLabel: '查看 AI 功能档案',
    filter: { category: 'AI功能' },
  },
  {
    code: 'MODULE-02',
    title: '可定制人设',
    en: 'Persona Archive',
    desc: '支持自定义 Bot 的语气、身份背景与专属知识库，打造独一无二的 AI',
    sourcePlugins: ['性格画像分析', '群聊数据分析'],
    maxCommands: 3,
    onePerPlugin: true,
    filterLabel: '查看 AI 功能档案',
    filter: { category: 'AI功能' },
  },
  {
    code: 'MODULE-03',
    title: '图像生成',
    en: 'Image Synthesis',
    desc: '集成多款绘图模型，支持文生图、图生图及二次元手办化处理',
    sourcePlugins: ['小维画图', 'AI绘图', 'Gemini绘图'],
    maxCommands: 3,
    onePerPlugin: true,
    filterLabel: '查看绘图功能档案',
    filter: { category: 'AI图片生成（视情况开放）' },
  },
  {
    code: 'MODULE-04',
    title: '游戏工具',
    en: 'Game Toolkit',
    desc: '提供原神/星铁/鸣潮等游戏公告推送、练度查询及自动签到工具',
    sourcePlugins: ['钓鱼小游戏', '修仙游戏'],
    maxCommands: 3,
    onePerPlugin: true,
    extraTags: ['原神', '星铁', '鸣潮'],
    filterLabel: '查看游戏功能档案',
    filter: { category: '游戏功能' },
  },
  {
    code: 'MODULE-05',
    title: 'B 站订阅',
    en: 'Bilibili Live',
    desc: '自动监测并推送目标直播间开播提醒，不错过任何精彩动态',
    sourcePlugins: ['B站直播订阅', 'B站功能'],
    maxCommands: 3,
    onePerPlugin: true,
    filterLabel: '检索 B 站相关档案',
    filter: { query: 'B站' },
  },
  {
    code: 'MODULE-06',
    title: '更多功能',
    en: 'Extended Play',
    desc: '包含群管工具、娱乐小游戏（海龟汤/文字冒险）等更多扩展玩法',
    sourcePlugins: ['海龟汤游戏', '文字冒险游戏', '群管理工具'],
    maxCommands: 4,
    onePerPlugin: true,
    filterLabel: '浏览娱乐互动档案',
    filter: { category: '娱乐互动' },
  },
]

function resolveModuleCommands(cfg: ModuleConfig): string[] {
  const out: string[] = []
  for (const name of cfg.sourcePlugins) {
    const item = ALL_GUIDE_ITEMS.find((i) => i.name === name)
    if (!item) continue
    const list = cfg.onePerPlugin ? item.commands.slice(0, 1) : item.commands
    for (const c of list) {
      if (!out.includes(c)) out.push(c)
      if (out.length >= cfg.maxCommands) return out
    }
  }
  return out
}

export function Features({ onOpenGuide }: FeaturesProps) {
  const [active, setActive] = useState(0)
  const { copyAndToast } = useToast()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const current = MODULES[active]
  const commands = resolveModuleCommands(current)

  const onTabsKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = active
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % MODULES.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + MODULES.length) % MODULES.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = MODULES.length - 1
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="features" className="relative py-[var(--section-pad)]">
      <div className="shell">
        {/* Section head — editorial serif, no mono scaffolding */}
        <div data-reveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="section-kicker">
              <FourPointStar size={10} />
              功能矩阵
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <h2 className="font-serif text-4xl font-bold leading-tight text-pearl sm:text-6xl">六大核心模块</h2>
              <span aria-hidden="true" className="font-latin-italic text-2xl text-gold sm:text-3xl">Six Modules</span>
            </div>
          </div>
          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <p className="max-w-[42ch] text-[15px] leading-[1.85] text-stone">
              覆盖日常群聊与多场景使用。选择模块查阅说明与关联指令，或检索全部插件档案。
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenGuide({})}
                className="btn-pill btn-outline-gold min-h-[46px] px-6 text-sm"
              >
                检索全部功能档案
              </button>
              <Link
                to="/guide"
                className="inline-flex min-h-[44px] items-center gap-1 text-xs text-stone transition-colors hover:text-gold"
              >
                打开指南专页
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Master-detail body */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12" data-reveal>
          {/* Module selector — hairline editorial index */}
          <div
            role="tablist"
            aria-label="六大核心模块"
            aria-orientation="vertical"
            onKeyDown={onTabsKeyDown}
            className="grid grid-cols-2 gap-x-5 lg:col-span-4 lg:block lg:border-t lg:border-[rgba(197,174,121,0.2)]"
          >
            {MODULES.map((m, i) => {
              const selected = i === active
              return (
                <button
                  key={m.code}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  type="button"
                  role="tab"
                  id={`module-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="module-detail-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative flex min-h-[64px] w-full items-center justify-between border-b text-left transition-all duration-200 lg:min-h-[78px] ${
                    selected
                      ? 'border-[rgba(197,174,121,0.45)] bg-[linear-gradient(90deg,rgba(197,174,121,0.09),transparent)]'
                      : 'border-[rgba(239,236,228,0.08)] hover:bg-white/[0.02]'
                  }`}
                >
                  <span className="flex items-baseline gap-3 lg:gap-5">
                    <span className={`font-num text-xl lg:text-2xl ${selected ? 'text-gold' : 'text-stone'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`font-serif text-lg font-bold lg:text-2xl ${selected ? 'text-gold' : 'text-pearl'}`}>
                      {m.title}
                    </span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-all duration-200 ${
                      selected ? 'translate-x-0 text-gold opacity-100' : '-translate-x-1 text-stone opacity-0 group-hover:opacity-50'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Detail — luminous dark schematic */}
          <div className="lg:col-span-8">
            <div id="module-detail-panel" role="tabpanel" aria-labelledby={`module-tab-${active}`} className="border-t border-[rgba(197,174,121,0.35)] pt-6">
              <div className="relative overflow-hidden rounded-2xl border border-[rgba(197,174,121,0.16)] bg-[rgba(16,20,28,0.65)]">
                <ModuleArtwork index={active} />
              </div>

              <div className="mt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-3xl font-bold text-pearl sm:text-4xl">{current.title}</h3>
                  <span className="font-latin-italic text-2xl text-gold">{current.en}</span>
                </div>

                <p className="mt-3 max-w-[62ch] text-base leading-[1.85] text-stone sm:text-[17px]">{current.desc}</p>

                {current.extraTags && (
                  <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs text-stone">
                    <span>覆盖示例</span>
                    {current.extraTags.map((t) => (
                      <span key={t} className="rounded-full border border-[rgba(197,174,121,0.22)] px-2.5 py-0.5 text-pearl">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-8 border-t border-white/5 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs tracking-wider text-stone">关联指令速查 · 点击复制</p>
                    <button
                      type="button"
                      onClick={() => onOpenGuide(current.filter)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-gold underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
                    >
                      {current.filterLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {commands.map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => copyAndToast(cmd, '指令')}
                        title={`复制指令：${cmd}`}
                        className="group inline-flex min-h-[42px] max-w-full items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-pearl transition-all hover:border-[rgba(197,174,121,0.5)] hover:text-gold sm:text-[13px]"
                      >
                        <span className="break-all">{cmd}</span>
                        <Copy className="h-3.5 w-3.5 shrink-0 text-stone transition-colors group-hover:text-gold" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
