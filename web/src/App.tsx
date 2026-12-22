import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { ToastProvider } from '@/components/Toasts'
import { OpeningSequence } from '@/components/OpeningSequence'
import { Topbar } from '@/components/Topbar'
import { NodeDrawer } from '@/components/NodeDrawer'
import { CookieConsent } from '@/components/CookieConsent'
import type { PaidTier } from '@/components/JoinModal'
import { Hero } from '@/sections/Hero'
import { Features, type GuideFilterTarget } from '@/sections/Features'
import { BotDossier } from '@/sections/BotDossier'
import { Pricing } from '@/sections/Pricing'
import { Policy } from '@/sections/Policy'
import { Contact } from '@/sections/Contact'
import { Footer } from '@/sections/Footer'
import { GuidePage } from '@/pages/GuidePage'
import { PayPage } from '@/pages/PayPage'
import { StatusPage } from '@/pages/StatusPage'
import { BoardPage } from '@/pages/BoardPage'
import { Link, navigate, normalizePath, useRoute } from '@/lib/router'
import { fetchBotAccounts, fetchVisitStats, summarizeAccounts, type AccountsState, type VisitStats } from '@/lib/api'
import { useReveal } from '@/hooks/useReveal'

const PAGE_TITLES: Record<string, string> = {
  '/': '月弦阁 · 深空联合中继站',
  '/guide': '月弦阁 · 功能指南 | 深空文献中心',
  '/pay': '月弦阁 · 入群开通 | 深空联合补给处',
  '/status': '月弦阁 · Bot 状态 | 深空节点监测',
  '/board': '月弦阁 · 社区留言板 | 深空通讯频段',
}

function SiteShell() {
  const route = useRoute()
  const { pathname } = route
  const isHome = pathname === '/'

  useReveal([pathname])

  const [accountsState, setAccountsState] = useState<AccountsState>({
    accounts: [],
    loading: true,
    error: false,
    updatedAt: null,
  })
  const [stats, setStats] = useState<VisitStats>({
    totalVisits: '--',
    todayVisits: '--',
    totalUsers: '--',
  })

  const loadAccounts = useCallback((force: boolean) => {
    setAccountsState((prev) => ({ ...prev, loading: true }))
    fetchBotAccounts(force)
      .then((list) => {
        setAccountsState({ accounts: list, loading: false, error: false, updatedAt: new Date() })
      })
      .catch(() => {
        setAccountsState((prev) => ({ ...prev, loading: false, error: true }))
      })
  }, [])

  useEffect(() => {
    loadAccounts(false)
    let cancelled = false
    fetchVisitStats()
      .then((s) => {
        if (!cancelled) setStats(s)
      })
      .catch(() => {
        // Keep '--' placeholders honestly when stats endpoint is unreachable
      })
    return () => {
      cancelled = true
    }
  }, [loadAccounts])

  const summary = useMemo(
    () => (accountsState.accounts.length > 0 ? summarizeAccounts(accountsState.accounts) : null),
    [accountsState.accounts],
  )

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [focusCredits, setFocusCredits] = useState(false)
  const [showBackTop, setShowBackTop] = useState(false)
  const [introOpen, setIntroOpen] = useState(
    () =>
      typeof window !== 'undefined' &&
      normalizePath(window.location.pathname) === '/' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [introKey, setIntroKey] = useState(0)

  useEffect(() => {
    if (!introOpen) document.documentElement.classList.add('intro-ready')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || '月弦阁 · 未找到页面'
  }, [pathname])

  useEffect(() => {
    if (!isHome && introOpen) {
      document.documentElement.classList.add('intro-ready')
      setIntroOpen(false)
    }
  }, [isHome, introOpen])

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 640)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openGuide = useCallback((target?: GuideFilterTarget) => {
    const params = new URLSearchParams()
    if (target?.query) params.set('q', target.query)
    if (target?.category) params.set('cat', target.category)
    const qs = params.toString()
    navigate(`/guide${qs ? `?${qs}` : ''}`)
  }, [])

  const openJoin = useCallback((tier: PaidTier) => {
    navigate(`/pay?tier=${encodeURIComponent(tier)}`)
  }, [])

  const openCredits = useCallback(() => {
    setFocusCredits(true)
    setDrawerOpen(true)
  }, [])

  const clearFocusCredits = useCallback(() => setFocusCredits(false), [])

  const handleIntroFinish = useCallback(() => {
    document.documentElement.classList.add('intro-ready')
    setIntroOpen(false)
  }, [])

  const replayIntro = useCallback(() => {
    if (pathname !== '/') {
      navigate('/')
    }
    document.documentElement.classList.remove('intro-ready')
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setIntroKey((k) => k + 1)
    setIntroOpen(true)
  }, [pathname])

  return (
    <div className="relative min-h-[100dvh] text-pearl">
      <div className="ambient-world" aria-hidden="true" />
      <div className="ambient-stars" aria-hidden="true" />
      <div className="grain-layer" aria-hidden="true" />

      <div className="relative z-10">
        <Topbar summary={summary} loading={accountsState.loading} onOpenDrawer={() => setDrawerOpen(true)} />

        {isHome ? (
          <main key="home">
            <Hero
              summary={summary}
              accountsState={accountsState}
              onRefreshAccounts={() => loadAccounts(true)}
              onOpenDrawer={() => setDrawerOpen(true)}
              onOpenGuide={() => openGuide()}
            />
            <Features onOpenGuide={openGuide} />
            <BotDossier onOpenGuide={openGuide} />
            <Pricing onOpenJoin={openJoin} />
            <Policy onOpenCredits={openCredits} />
            <Contact />
          </main>
        ) : pathname === '/guide' ? (
          <main key={`guide${route.search}`}>
            <GuidePage />
          </main>
        ) : pathname === '/pay' ? (
          <main key={`pay${route.search}`}>
            <PayPage />
          </main>
        ) : pathname === '/status' ? (
          <main>
            <StatusPage accountsState={accountsState} summary={summary} stats={stats} onRefresh={() => loadAccounts(true)} />
          </main>
        ) : pathname === '/board' ? (
          <main>
            <BoardPage />
          </main>
        ) : (
          <main>
            <section className="flex min-h-[72dvh] flex-col items-center justify-center px-6 pt-20 text-center">
              <p className="font-mono text-xs tracking-[0.3em] text-gold">SIGNAL LOST · 404</p>
              <h1 className="mt-4 font-serif text-4xl font-bold text-pearl sm:text-5xl">未找到该频率坐标</h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">你访问的页面地址不存在，或已迁入新的中继频段。</p>
              <Link to="/" className="btn-pill btn-gold mt-8">
                返回中继站首页
              </Link>
            </section>
          </main>
        )}

        <Footer onOpenCredits={openCredits} onReplayIntro={replayIntro} />

        {showBackTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="返回顶部"
            className="fixed bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(197,174,121,0.35)] bg-[rgba(13,16,22,0.85)] text-gold shadow-lg backdrop-blur-md transition-colors hover:border-gold"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>

      <CookieConsent />

      <NodeDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        focusCredits={focusCredits}
        onClearFocusCredits={clearFocusCredits}
        accountsState={accountsState}
        summary={summary}
        stats={stats}
        onRefresh={() => loadAccounts(true)}
        onOpenGuide={() => openGuide()}
      />

      {introOpen && isHome && <OpeningSequence key={introKey} onFinish={handleIntroFinish} />}
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <SiteShell />
    </ToastProvider>
  )
}
