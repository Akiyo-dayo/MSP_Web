import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  CalendarClock,
  Copy,
  ExternalLink,
  Radio,
  RotateCw,
  Server,
  ShieldCheck,
  WifiOff,
} from 'lucide-react'
import {
  summarizeAccounts,
  type AccountSummary,
  type AccountsState,
  type BotAccount,
  type VisitStats,
} from '@/lib/api'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { PageHeader } from '@/components/PageHeader'
import { QuickNav } from '@/components/QuickNav'
import { useToast } from '@/components/Toasts'
import markLight from '@/assets/spacetrek-mark-light.png'

interface StatusPageProps {
  accountsState: AccountsState
  summary: AccountSummary | null
  stats: VisitStats
  onRefresh: () => void
}

type FilterKey = 'all' | 'ok' | 'down' | 'internal' | 'ban'

function isInternal(a: BotAccount): boolean {
  return /非卖/.test(`${a.name || ''}${a.note || ''}`)
}

function normalizeQQ(raw: unknown): string {
  return String(raw ?? '').replace(/\D/g, '')
}

function calculateStableTime(dateStr?: string): string {
  if (!dateStr) return '运行中'
  const start = new Date(dateStr)
  const diffMs = Date.now() - start.getTime()
  if (Number.isNaN(start.getTime()) || diffMs < 0) return '运行中'
  const days = Math.floor(diffMs / 86400000)
  const hours = Math.floor((diffMs % 86400000) / 3600000)
  return days > 0 ? `${days}天${hours}小时` : `${hours}小时`
}

function normalizeRegion(v?: string): string {
  return String(v || '').trim().toLowerCase() === 'na' ? 'NA' : 'Astr'
}

function statusRank(a: BotAccount): number {
  if (a.status === 'ok') return isInternal(a) ? 1 : 0
  if (a.status === 'temp') return 2
  if (a.status === 'offline') return isInternal(a) ? 4 : 3
  return 5
}

function statusBadge(st: string) {
  if (st === 'ok') {
    return {
      label: '运行正常',
      cls: 'border-[rgba(67,197,139,0.32)] bg-[rgba(67,197,139,0.1)] text-[#6BD8A5]',
      dot: 'bg-signal-ok',
    }
  }
  if (st === 'temp') {
    return {
      label: '临时冻结',
      cls: 'border-[rgba(227,179,75,0.35)] bg-[rgba(227,179,75,0.1)] text-[#E3B34B]',
      dot: 'bg-signal-warn',
    }
  }
  if (st === 'offline') {
    return {
      label: '离线',
      cls: 'border-[rgba(210,54,66,0.35)] bg-[rgba(210,54,66,0.1)] text-[#EE7A83]',
      dot: 'bg-crimson-text',
    }
  }
  return {
    label: '永久封禁',
    cls: 'border-white/15 bg-white/[0.04] text-stone',
    dot: 'bg-stone',
  }
}

export function StatusPage({ accountsState, summary, stats, onRefresh }: StatusPageProps) {
  const { copyAndToast } = useToast()
  const { accounts, loading, error, updatedAt } = accountsState
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const s = useMemo(
    () => summary || (accounts.length > 0 ? summarizeAccounts(accounts) : null),
    [summary, accounts],
  )

  const counts = useMemo(() => {
    return {
      all: accounts.length,
      ok: accounts.filter((i) => i.status === 'ok').length,
      down: accounts.filter((i) => (i.status === 'offline' || i.status === 'temp') && !isInternal(i)).length,
      internal: accounts.filter((i) => i.status !== 'ban' && isInternal(i)).length,
      ban: accounts.filter((i) => i.status === 'ban').length,
    }
  }, [accounts])

  const filtered = useMemo(() => {
    return accounts
      .filter((i) => {
        if (activeFilter === 'ok') return i.status === 'ok'
        if (activeFilter === 'down') return (i.status === 'offline' || i.status === 'temp') && !isInternal(i)
        if (activeFilter === 'internal') return i.status !== 'ban' && isInternal(i)
        if (activeFilter === 'ban') return i.status === 'ban'
        return true
      })
      .slice()
      .sort((a, b) => statusRank(a) - statusRank(b))
  }, [accounts, activeFilter])

  const updatedText = updatedAt
    ? `${String(updatedAt.getHours()).padStart(2, '0')}:${String(updatedAt.getMinutes()).padStart(2, '0')}:${String(
        updatedAt.getSeconds(),
      ).padStart(2, '0')}`
    : '--:--:--'

  const modeLabel = loading ? 'MODE: SYNCING' : error && !s ? 'MODE: OFFLINE' : s ? 'MODE: ONLINE' : 'MODE: STANDBY'
  const modeDot = loading && !s ? 'bg-signal-warn animate-pulse' : error && !s ? 'bg-crimson-text' : 'bg-signal-ok'

  const filterDefs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: '全部', count: counts.all },
    { key: 'ok', label: '运行正常', count: counts.ok },
    { key: 'down', label: '维护 / 冻结', count: counts.down },
    ...(counts.internal ? [{ key: 'internal' as FilterKey, label: '非卖节点', count: counts.internal }] : []),
    ...(counts.ban ? [{ key: 'ban' as FilterKey, label: '已停用', count: counts.ban }] : []),
  ]

  return (
    <div className="page-enter">
      <PageHeader
        kicker="频率监测阵列 · Node Monitor"
        title="Bot 状态总览"
        latin="Node Monitor"
        description="基于实时接口数据生成，便于快速判断可服务节点可用性与异常账号。非卖内部账号与已停用归档账号不计入对外服务池。"
      >
        <button type="button" onClick={onRefresh} disabled={loading} className="btn-pill btn-gold disabled:opacity-60">
          <RotateCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? '正在同步频率…' : '重新同步频率'}
        </button>
        <a href={EXTERNAL_LINKS.admin} target="_blank" rel="noopener noreferrer" className="btn-pill btn-outline-gold">
          管理终端
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </PageHeader>

      <section className="pb-[var(--section-pad)]" aria-label="节点监测数据">
        <div className="shell space-y-8">
          {/* Mode bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(197,174,121,0.2)] bg-[rgba(18,22,31,0.72)] px-6 py-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-pearl">
                <span className={`h-2 w-2 rounded-full ${modeDot}`} />
                {modeLabel}
              </span>
              <span className="text-xs text-stone">最近同步 {updatedText}</span>
              <span className="font-mono text-xs text-gold">总账号 {s ? s.total + s.internalCount + s.banCount : counts.all} · 非卖 {counts.internal} · 已归档 {counts.ban}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone">
              <span>
                累计访问 <strong className="ml-1 font-num text-base font-medium text-pearl tnum">{stats.totalVisits}</strong>
              </span>
              <span>
                今日访客 <strong className="ml-1 font-num text-base font-medium text-pearl tnum">{stats.todayVisits}</strong>
              </span>
              <span>
                独立用户 <strong className="ml-1 font-num text-base font-medium text-pearl tnum">{stats.totalUsers}</strong>
              </span>
            </div>
          </div>

          {/* Summary cards */}
          {s && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-[rgba(197,174,121,0.3)] bg-[#12161F] p-6">
                <div className="flex items-center justify-between text-xs text-stone">
                  <span>可服务节点在线</span>
                  <ShieldCheck className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-3 font-num text-5xl font-medium leading-none text-pearl tnum">
                  {s.ok}
                  <span className="text-2xl text-stone"> / {s.total}</span>
                </p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${Math.round(s.ratio * 100)}%` }} />
                </div>
                <p className="mt-2.5 text-xs text-stone">服务池可用率 {Math.round(s.ratio * 100)}%</p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#12161F] p-6">
                <div className="flex items-center justify-between text-xs text-stone">
                  <span>维护 / 临时冻结</span>
                  <CalendarClock className="h-4 w-4 text-[#E3B34B]" />
                </div>
                <p className="mt-3 font-num text-5xl font-medium leading-none text-[#E3B34B] tnum">{counts.down}</p>
                <p className="mt-4 text-xs text-stone">
                  临时冻结 {accounts.filter((a) => a.status === 'temp' && !isInternal(a)).length} · 离线维护{' '}
                  {accounts.filter((a) => a.status === 'offline' && !isInternal(a)).length}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#12161F] p-6">
                <div className="flex items-center justify-between text-xs text-stone">
                  <span>非卖节点</span>
                  <Radio className="h-4 w-4 text-stone" />
                </div>
                <p className="mt-3 font-num text-5xl font-medium leading-none text-pearl tnum">{counts.internal}</p>
                <p className="mt-4 text-xs text-stone">内部/非售账号，不占用对外服务名额</p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#12161F] p-6">
                <div className="flex items-center justify-between text-xs text-stone">
                  <span>已停用 / 归档</span>
                  <WifiOff className="h-4 w-4 text-stone" />
                </div>
                <p className="mt-3 font-num text-5xl font-medium leading-none text-stone tnum">{counts.ban}</p>
                <p className="mt-4 text-xs text-stone">永久封禁停用，已从服务池移除</p>
              </div>
            </div>
          )}

          {/* Frequency spectrum bar */}
          {accounts.length > 0 && (
            <div className="rounded-2xl border border-white/[0.08] bg-[rgba(18,22,31,0.6)] px-6 py-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="tracking-wider text-pearl">全账号频率矩阵（每格代表一个账号）</span>
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-stone">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-signal-ok" /> 正常
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-signal-warn" /> 临时冻结
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-crimson-text" /> 离线
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm bg-white/25" /> 已停用
                  </span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
                {accounts.map((a, i) => {
                  const cls =
                    a.status === 'ok'
                      ? 'bg-signal-ok'
                      : a.status === 'temp'
                        ? 'bg-signal-warn'
                        : a.status === 'offline'
                          ? 'bg-crimson-text'
                          : 'bg-white/20'
                  return (
                    <span
                      key={`${a.qq_number || a.qq || a.name}-${i}`}
                      title={`${a.name || '未命名账号'} · ${statusBadge(a.status).label}`}
                      className={`h-3 min-w-[8px] flex-1 rounded-[3px] ${cls}`}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {/* Refresh warning when stale data exists */}
          {error && accounts.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(227,179,75,0.35)] bg-[rgba(227,179,75,0.08)] px-6 py-4 text-sm text-pearl">
              <span>本次同步未成功，当前展示最近一次成功获取的节点数据（{updatedText}）。</span>
              <button
                type="button"
                onClick={onRefresh}
                className="min-h-[38px] rounded-full border border-[rgba(227,179,75,0.5)] px-4 text-xs text-[#E3B34B] hover:bg-[rgba(227,179,75,0.1)]"
              >
                重试同步
              </button>
            </div>
          )}

          {/* Filter chips */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="筛选账号状态">
              {filterDefs.map((f) => {
                const active = activeFilter === f.key
                return (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(f.key)}
                    className={`min-h-[42px] rounded-full border px-4 text-xs transition-colors ${
                      active
                        ? 'border-gold bg-gold font-medium text-[#11141B]'
                        : 'border-white/10 bg-[#12161F] text-stone hover:border-[rgba(197,174,121,0.4)] hover:text-pearl'
                    }`}
                  >
                    {f.label} ({f.count})
                  </button>
                )
              })}
            </div>
            <span className="font-mono text-xs text-stone">当前显示 {filtered.length} 个账号</span>
          </div>

          {/* Account grid */}
          {loading && accounts.length === 0 && !error ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="正在同步节点数据">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-48 animate-pulse rounded-2xl border border-white/[0.07] bg-[#12161F]" />
              ))}
            </div>
          ) : error && accounts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[rgba(210,54,66,0.4)] bg-[rgba(18,22,31,0.7)] px-6 py-16 text-center">
              <Server className="mx-auto h-8 w-8 text-crimson-text" />
              <p className="mt-4 font-serif text-2xl font-bold text-pearl">暂时无法获取节点状态</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-stone">节点频率接口暂时不可达，请检查网络后重试。我们不会伪造在线状态。</p>
              <button type="button" onClick={onRefresh} className="btn-pill btn-gold mt-6">
                <RotateCw className="h-4 w-4" />
                重新加载
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/15 bg-[rgba(18,22,31,0.5)] py-16 text-center">
              <p className="font-serif text-xl font-bold text-pearl">当前筛选条件下暂无账号</p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="mt-4 text-xs text-gold underline-offset-4 hover:underline"
              >
                查看全部账号
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, idx) => {
                const badge = statusBadge(item.status)
                const rawQQ = String(item.qq_number ?? item.qq ?? '')
                const q = normalizeQQ(rawQQ)
                const validQQ = /^\d{5,12}$/.test(q)
                const avatarSrc = validQQ ? `https://q1.qlogo.cn/g?b=qq&nk=${q}&s=100` : markLight
                const region = normalizeRegion(item.region)

                return (
                  <article
                    key={`${rawQQ}-${item.name}-${idx}`}
                    className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#12161F] p-5 transition-colors hover:border-[rgba(197,174,121,0.35)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={avatarSrc}
                          alt={`${item.name || '节点'} 头像`}
                          width={46}
                          height={46}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const img = e.currentTarget
                            if (!img.dataset.fallback) {
                              img.dataset.fallback = '1'
                              img.src = markLight
                            }
                          }}
                          className="h-11 w-11 shrink-0 rounded-full border border-[rgba(197,174,121,0.25)] bg-[#0D1016] object-cover"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="truncate font-serif text-lg font-bold text-pearl">{item.name || '未命名账号'}</h3>
                            <span
                              className={`rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                                region === 'NA'
                                  ? 'border-[rgba(197,174,121,0.4)] text-gold'
                                  : 'border-white/15 text-stone'
                              }`}
                            >
                              {region}
                            </span>
                          </div>
                          {item.note && <p className="mt-0.5 truncate text-[11px] text-gold">{item.note}</p>}
                        </div>
                      </div>

                      <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] ${badge.cls}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                        {badge.label}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                      <span className="font-mono text-xs text-stone">QQ: <span className="text-pearl">{rawQQ || '-'}</span></span>
                      {validQQ && (
                        <button
                          type="button"
                          onClick={() => copyAndToast(q, 'QQ号')}
                          aria-label={`复制账号 QQ ${q}`}
                          className="inline-flex min-h-[30px] items-center gap-1 rounded-md px-2 text-[11px] text-stone transition-colors hover:bg-white/[0.05] hover:text-gold"
                        >
                          <Copy className="h-3 w-3" />
                          复制
                        </button>
                      )}
                    </div>

                    <div className="mt-2 text-xs text-stone">
                      {item.status === 'ok' && (
                        <p>
                          稳定运行时长：<span className="font-medium text-pearl">{calculateStableTime(item.last_unban_date)}</span>
                        </p>
                      )}
                      {item.status === 'temp' && (
                        <p>
                          预计解封时间：<span className="font-medium text-[#E3B34B]">{item.unban_date || '待更新'}</span>
                        </p>
                      )}
                      {item.status === 'offline' && (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>当前账号处于离线维护状态</span>
                          <a
                            href={EXTERNAL_LINKS.botLogin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-[rgba(197,174,121,0.35)] px-3 text-[11px] text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.08)]"
                          >
                            扫码登录
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </div>
                      )}
                      {item.status !== 'ok' && item.status !== 'temp' && item.status !== 'offline' && (
                        <p>此账号已被永久停用</p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <QuickNav current="status" />
    </div>
  )
}
