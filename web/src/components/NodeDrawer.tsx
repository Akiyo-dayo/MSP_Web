import { useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Gamepad2,
  HeartHandshake,
  MessageSquare,
  RotateCw,
  Server,
  X,
} from 'lucide-react'
import creditsRaw from '@/data/credits.json'
import { STATUS_LABEL, type AccountSummary, type AccountsState, type BotAccount, type VisitStats } from '@/lib/api'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { Link } from '@/lib/router'

const credits = creditsRaw as { name: string; url: string }[]

interface NodeDrawerProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  focusCredits: boolean
  onClearFocusCredits: () => void
  accountsState: AccountsState
  summary: AccountSummary | null
  stats: VisitStats
  onRefresh: () => void
  onOpenGuide: () => void
}

export function NodeDrawer({
  open,
  onOpenChange,
  focusCredits,
  onClearFocusCredits,
  accountsState,
  summary,
  stats,
  onRefresh,
  onOpenGuide,
}: NodeDrawerProps) {
  const [showAllNodes, setShowAllNodes] = useState(false)
  const [expandCredits, setExpandCredits] = useState(false)
  const creditsRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && focusCredits) {
      const t = window.setTimeout(() => {
        const el = creditsRef.current
        const scroller = scrollRef.current
        if (el && scroller) {
          const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
          scroller.scrollTop = Math.max(0, top - 12)
          setExpandCredits(true)
        }
        onClearFocusCredits()
      }, 120)
      return () => clearTimeout(t)
    }
  }, [open, focusCredits, onClearFocusCredits])

  const { loading, error, updatedAt } = accountsState
  const s = summary
  const downCount = s ? s.downService.length : 0
  const allOk = s ? downCount === 0 : false

  const listToRender: BotAccount[] = (() => {
    if (!s) return []
    if (showAllNodes) return s.servicePool
    return s.downService
  })()

  const statusLabel = (a: BotAccount) => STATUS_LABEL[a.status] || a.status
  const statusDotCls = (st: string) =>
    st === 'ok' ? 'bg-signal-ok' : st === 'temp' ? 'bg-signal-warn' : 'bg-crimson-dark'

  const updatedText = updatedAt
    ? `${String(updatedAt.getHours()).padStart(2, '0')}:${String(updatedAt.getMinutes()).padStart(2, '0')}:${String(updatedAt.getSeconds()).padStart(2, '0')}`
    : '--:--:--'

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-anim fixed inset-0 z-40 bg-[rgba(8,10,16,0.72)] backdrop-blur-[3px]" />
        <Dialog.Content className="drawer-anim fixed inset-y-0 right-0 z-50 flex w-full max-w-[480px] flex-col border-l border-[rgba(197,174,121,0.22)] bg-ink-950 text-ivory shadow-[-24px_0_80px_rgba(0,0,0,0.5)] focus:outline-none">
          <div className="flex items-start justify-between border-b border-white/15 px-6 py-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-brass">NODE TERMINAL · 拉海洛监测阵列</p>
              <Dialog.Title className="mt-1 font-serif text-2xl font-bold text-ivory">节点终端</Dialog.Title>
              <Dialog.Description className="mt-1 text-xs text-muted-dark">
                实时同步深空联合 Bot 节点频率与站点访问统计
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="关闭节点终端"
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-muted-dark transition-colors hover:border-white/40 hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
            {/* Status summary */}
            <div className="border border-white/15 bg-ink-900 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      error ? 'bg-crimson-dark' : loading && !s ? 'bg-signal-warn animate-pulse' : allOk ? 'bg-signal-ok' : 'bg-signal-warn'
                    }`}
                  />
                  <span className="text-sm font-medium text-ivory">
                    {error
                      ? '频率遥测暂不可达'
                      : loading && !s
                        ? '频率检测中...'
                        : downCount === 0
                          ? '频率稳定 · 可服务节点全部在线'
                          : `在线 ${s?.ok ?? 0}/${s?.total ?? 0} · ${downCount} 个维护中`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  className="inline-flex min-h-[36px] items-center gap-1.5 border border-white/20 px-2.5 text-xs text-ivory transition-colors hover:border-brass hover:text-brass disabled:opacity-50"
                >
                  <RotateCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  {loading ? '同步中' : '重新同步'}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-muted-dark">
                <span>{error ? 'MODE: OFFLINE' : 'MODE: ONLINE · 实时链路'}</span>
                <span className="tnum">更新于 {updatedText}</span>
              </div>
            </div>

            {/* Visitor stats */}
            <div className="mt-4 grid grid-cols-3 border border-white/15 bg-[rgba(23,27,38,0.6)]">
              {[
                { label: '累计访问', value: stats.totalVisits },
                { label: '今日访客', value: stats.todayVisits },
                { label: '独立用户', value: stats.totalUsers },
              ].map((it, i) => (
                <div key={it.label} className={`px-3 py-3.5 ${i > 0 ? 'border-l border-white/10' : ''}`}>
                  <p className="text-[11px] text-muted-dark">{it.label}</p>
                  <p className="mt-1 font-cond text-2xl font-semibold tracking-wide text-ivory tnum">{it.value}</p>
                </div>
              ))}
            </div>

            {/* Node list */}
            <div className="mt-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-ivory">
                  <Activity className="h-4 w-4 text-brass" />
                  节点频率明细
                </h3>
                <button
                  type="button"
                  aria-pressed={showAllNodes}
                  onClick={() => setShowAllNodes((v) => !v)}
                  className={`min-h-[36px] border px-2.5 text-xs transition-colors ${
                    showAllNodes
                      ? 'border-brass bg-[rgba(216,184,124,0.14)] text-brass'
                      : 'border-white/20 text-muted-dark hover:border-white/40 hover:text-ivory'
                  }`}
                >
                  {showAllNodes ? '仅看不可用' : '查看全部服务节点'}
                </button>
              </div>
              <p className="mt-2 text-xs text-muted-dark">
                {showAllNodes
                  ? '当前显示全部可服务节点（不含非卖与已归档账号）。'
                  : '仅显示当前不可用账号（临时冻结 / 离线维护等异常状态）。'}
              </p>

              <div className="mt-4 space-y-2.5">
                {error && (
                  <div className="border border-[rgba(224,75,86,0.4)] bg-[rgba(224,75,86,0.08)] p-4">
                    <p className="text-sm text-ivory">暂时无法拉取节点列表，请稍后重试，或前往线上状态页查看。</p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={onRefresh}
                        className="min-h-[40px] border border-white/25 px-3.5 text-xs text-ivory transition-colors hover:border-white/60"
                      >
                        ↻ 重新检测
                      </button>
                      <Link
                        to="/status"
                        onClick={() => onOpenChange(false)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gold px-4 text-xs font-medium text-[#11141B] transition-colors hover:bg-gold-bright"
                      >
                        打开完整状态监测页
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {!error && loading && !s && (
                  <div className="space-y-2.5" aria-label="正在同步频率">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-16 animate-pulse border border-white/10 bg-ink-900" />
                    ))}
                  </div>
                )}

                {!error && s && listToRender.length === 0 && (
                  <div className="border border-white/10 bg-[rgba(23,27,38,0.5)] px-4 py-6 text-center text-sm text-muted-dark">
                    <span className="text-signal-ok">✦</span> 频率稳定 · 可服务节点无异常
                  </div>
                )}

                {!error &&
                  listToRender.map((a, idx) => (
                    <div
                      key={`${a.qq || a.qq_number || a.name}-${idx}`}
                      className="border border-white/10 bg-ink-900 px-4 py-3.5 transition-colors hover:border-white/30"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="truncate text-sm font-medium text-ivory">{a.name || '未命名账号'}</span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 border border-white/15 px-2 py-0.5 text-xs text-muted-dark">
                          <span className={`h-1.5 w-1.5 rounded-full ${statusDotCls(a.status)}`} />
                          {statusLabel(a)}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-muted-dark">
                        QQ: {a.qq || a.qq_number || '-'}
                        {a.region ? ` · ${a.region}` : ''}
                        {a.note ? ` · ${a.note}` : ''}
                      </p>
                    </div>
                  ))}
              </div>

              <Link
                to="/status"
                onClick={() => onOpenChange(false)}
                className="mt-4 flex min-h-[44px] items-center justify-between border border-white/15 px-4 text-xs text-muted-dark transition-colors hover:border-brass hover:text-brass"
              >
                <span>查看完整状态监测页</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Quick links */}
            <div className="mt-8">
              <h3 className="font-serif text-lg font-bold text-ivory">快速频段</h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onOpenChange(false)
                    onOpenGuide()
                  }}
                  className="flex min-h-[52px] items-center gap-2.5 border border-white/15 bg-ink-900 px-3.5 text-left text-sm text-ivory transition-colors hover:border-brass"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-brass" />
                  功能指南
                </button>
                <Link
                  to="/board"
                  onClick={() => onOpenChange(false)}
                  className="flex min-h-[52px] items-center gap-2.5 border border-white/15 bg-ink-900 px-3.5 text-sm text-ivory transition-colors hover:border-brass"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-brass" />
                  社区留言
                </Link>
                <a
                  href={EXTERNAL_LINKS.mcServer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center gap-2.5 border border-white/15 bg-ink-900 px-3.5 text-sm text-ivory transition-colors hover:border-brass"
                >
                  <Gamepad2 className="h-4 w-4 shrink-0 text-brass" />
                  免费MC服务器
                </a>
                <Link
                  to="/pay"
                  onClick={() => onOpenChange(false)}
                  className="flex min-h-[52px] items-center gap-2.5 border border-white/15 bg-ink-900 px-3.5 text-sm text-ivory transition-colors hover:border-brass"
                >
                  <Server className="h-4 w-4 shrink-0 text-brass" />
                  开通说明页
                </Link>
              </div>
            </div>

            {/* Open-source credits */}
            <div ref={creditsRef} className="mt-8 border-t border-white/15 pt-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-ivory">
                  <HeartHandshake className="h-4 w-4 text-brass" />
                  致谢（开源项目）
                </h3>
                <span className="font-mono text-xs text-muted-dark">{credits.length} 项</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-dark">本机器人参考的开源插件均已列出，版权归原作者所有。</p>

              <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {(expandCredits ? credits : credits.slice(0, 12)).map((c) => (
                  <a
                    key={c.url}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[36px] items-center justify-between gap-1 border border-white/10 bg-[rgba(23,27,38,0.5)] px-2.5 py-1.5 font-mono text-[11px] text-muted-dark transition-colors hover:border-[rgba(216,184,124,0.5)] hover:text-ivory"
                  >
                    <span className="truncate" title={c.name}>{c.name}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-50 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
              {credits.length > 12 && (
                <button
                  type="button"
                  onClick={() => setExpandCredits((v) => !v)}
                  className="mt-3 min-h-[40px] w-full border border-white/15 text-xs text-ivory transition-colors hover:border-brass hover:text-brass"
                >
                  {expandCredits ? '收起开源列表' : `展开全部 ${credits.length} 个开源项目`}
                </button>
              )}

              <p className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-muted-dark">
                素材说明：页面中展示的《鸣潮》角色立绘、场景图与深空联合 / 星炬学院徽记等素材，其著作权与相关权利归库洛游戏（Kuro Games）等原始权利人所有，本页仅作主题展示、说明与集成用途。
              </p>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
