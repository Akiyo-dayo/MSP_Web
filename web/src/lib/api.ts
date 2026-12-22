export interface BotAccount {
  name?: string
  qq?: string
  qq_number?: string
  status: string
  region?: string
  note?: string
  last_unban_date?: string
  unban_date?: string
}

export interface AccountSummary {
  total: number
  ok: number
  ratio: number
  servicePool: BotAccount[]
  okList: BotAccount[]
  downService: BotAccount[]
  internalCount: number
  banCount: number
  desc: string
}

export interface AccountsState {
  accounts: BotAccount[]
  loading: boolean
  error: boolean
  updatedAt: Date | null
}

export interface VisitStats {
  totalVisits: string
  todayVisits: string
  totalUsers: string
}

export const STATUS_LABEL: Record<string, string> = {
  ok: '在线',
  temp: '临时冻结',
  offline: '离线维护',
  ban: '已停用',
}

function isInternalAccount(a: BotAccount): boolean {
  return /非卖/.test(`${a.name || ''}${a.note || ''}`)
}

export function summarizeAccounts(accounts: BotAccount[]): AccountSummary {
  const publicService = accounts.filter((a) => a.status !== 'ban' && !isInternalAccount(a))
  const servicePool = publicService.length ? publicService : accounts.filter((a) => a.status !== 'ban')
  const okList = servicePool.filter((a) => a.status === 'ok')
  const downService = servicePool.filter((a) => a.status !== 'ok')
  const internalCount = accounts.filter((a) => a.status !== 'ban' && isInternalAccount(a)).length
  const banCount = accounts.filter((a) => a.status === 'ban').length

  const total = servicePool.length
  const ok = okList.length
  const ratio = total ? ok / total : 0
  const extras: string[] = []
  if (internalCount) extras.push(`${internalCount} 非卖`)
  if (banCount) extras.push(`${banCount} 已归档`)
  const suffix = extras.length ? `（另含 ${extras.join(' · ')}）` : ''
  const desc = ratio === 1
    ? `可服务节点全部在线${suffix}`
    : `可服务节点在线 ${ok}/${total}${suffix}`

  return { total, ok, ratio, servicePool, okList, downService, internalCount, banCount, desc }
}

let accountsInflight: Promise<BotAccount[]> | null = null

export function fetchBotAccounts(force = false): Promise<BotAccount[]> {
  if (!force && accountsInflight) return accountsInflight
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 7000)
  accountsInflight = fetch('/api/bot/accounts', {
    signal: controller.signal,
    cache: 'no-store',
  })
    .then(async (r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      const data = await r.json()
      if (!Array.isArray(data)) throw new Error('Invalid payload')
      return data as BotAccount[]
    })
    .finally(() => {
      clearTimeout(timer)
      accountsInflight = null
    })
  return accountsInflight
}

export async function fetchVisitStats(): Promise<VisitStats> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6000)
  const parse = async (r: Response): Promise<VisitStats> => {
    if (!r.ok) throw new Error(`HTTP ${r.status}`)
    const d = await r.json()
    const fmt = (v: unknown) => (v === null || v === undefined ? '--' : String(v))
    return {
      totalVisits: fmt(d.total_visits ?? d.totalVisits),
      todayVisits: fmt(d.today_visits ?? d.todayVisits),
      totalUsers: fmt(d.total_users ?? d.totalUsers),
    }
  }
  try {
    return await parse(await fetch('/api/stats', { signal: controller.signal, cache: 'no-store' }))
  } catch {
    return await parse(await fetch('/api/visit', { method: 'POST', signal: controller.signal }))
  } finally {
    clearTimeout(timer)
  }
}
