import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react'
import markLight from '@/assets/spacetrek-mark-light.png'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { Link, useRoute } from '@/lib/router'
import type { AccountSummary } from '@/lib/api'

interface TopbarProps {
  summary: AccountSummary | null
  loading: boolean
  onOpenDrawer: () => void
}

const PAGE_NAV = [
  { to: '/', label: '首页', match: (p: string, h: string) => p === '/' && h !== '#pricing' },
  { to: '/guide', label: '功能指南', match: (p: string) => p === '/guide' },
  { to: '/#pricing', label: '价格', match: (p: string, h: string) => p === '/' && h === '#pricing' },
  { to: '/status', label: '状态监测', match: (p: string) => p === '/status' },
  { to: '/board', label: '社区留言', match: (p: string) => p === '/board' },
]

const HOME_SECTIONS = [
  { to: '/#features', label: '核心功能' },
  { to: '/#bot-intro', label: '机体说明' },
  { to: '/#pricing', label: '价格方案' },
  { to: '/#policy', label: '服务条例' },
  { to: '/#contact', label: '联系与入群' },
]

export function Topbar({ summary, loading, onOpenDrawer }: TopbarProps) {
  const { pathname, hash } = useRoute()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const dotColor = summary ? (summary.downService.length === 0 ? 'bg-signal-ok' : 'bg-signal-warn') : 'bg-signal-warn'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled || menuOpen || pathname !== '/'
          ? 'border-b border-[rgba(197,174,121,0.14)] bg-[rgba(13,16,22,0.84)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="shell flex h-[80px] items-center justify-between gap-4">
        <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="月弦阁首页">
          <img
            src={markLight}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 object-contain opacity-95 transition-opacity group-hover:opacity-100"
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-bold tracking-[0.18em] text-pearl">月弦阁</span>
            <span className="mt-1 font-latin-italic text-[14px] leading-none text-gold">Spacetrek Relay</span>
          </span>
        </Link>

        <nav aria-label="主导航" className="hidden items-center gap-0.5 lg:flex">
          {PAGE_NAV.map((item) => {
            const active = item.match(pathname, hash)
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative px-4 py-2 text-sm tracking-[0.1em] transition-colors duration-200 xl:px-5 ${
                  active ? 'text-gold' : 'text-stone hover:text-pearl'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-4 right-4 h-px origin-center bg-gold transition-transform duration-300 ease-out xl:left-5 xl:right-5 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="查看节点实时状态与终端明细"
            title="节点实时频率 · 打开终端抽屉"
            className="hidden h-10 items-center gap-2 rounded-full border border-[rgba(197,174,121,0.25)] bg-[rgba(18,22,31,0.55)] px-3.5 text-xs text-pearl transition-colors hover:border-gold sm:inline-flex"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
            <span className="font-mono text-[11px] text-stone tnum">
              {summary ? `${summary.ok}/${summary.total}` : loading ? '同步中' : '--'}
            </span>
            <Terminal className="h-3 w-3 text-gold" />
          </button>

          <Link
            to="/pay"
            className="hidden h-10 items-center justify-center rounded-full border border-gold bg-gold px-4 text-xs font-medium text-[#11141B] transition-colors hover:border-gold-bright hover:bg-gold-bright md:inline-flex"
          >
            入群开通
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(239,236,228,0.18)] text-pearl transition-colors hover:border-gold lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-[rgba(197,174,121,0.12)] bg-[rgba(13,16,22,0.98)] px-6 pb-7 pt-4 backdrop-blur-xl lg:hidden">
          <p className="text-[11px] tracking-[0.2em] text-stone">站点页面</p>
          <nav aria-label="移动端主导航" className="mt-2 flex flex-col divide-y divide-white/5">
            {[
              { to: '/', label: '首页' },
              { to: '/guide', label: '功能指南' },
              { to: '/status', label: '状态监测' },
              { to: '/board', label: '社区留言' },
              { to: '/pay', label: '入群开通' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-[48px] items-center justify-between font-serif text-lg font-bold text-pearl"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-gold" />
              </Link>
            ))}
          </nav>

          <p className="mt-5 text-[11px] tracking-[0.2em] text-stone">首页板块直达</p>
          <nav aria-label="首页板块导航" className="mt-2 grid grid-cols-2 gap-2">
            {HOME_SECTIONS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-[42px] items-center rounded-xl border border-white/10 px-3 text-xs text-stone transition-colors hover:border-gold hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link to="/pay" className="btn-pill btn-gold w-full px-3 text-sm">
              入群开通
            </Link>
            <a
              href={EXTERNAL_LINKS.qqGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-outline-gold w-full px-3 text-sm"
            >
              加入用户群
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
