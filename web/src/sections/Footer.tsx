import { ArrowUp, ArrowUpRight, HeartHandshake, Play } from 'lucide-react'
import markLight from '@/assets/spacetrek-mark-light.png'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { Link } from '@/lib/router'

interface FooterProps {
  onOpenCredits: () => void
  onReplayIntro: () => void
}

const PAGE_LINKS = [
  { to: '/', label: '中继站首页' },
  { to: '/guide', label: '功能指南' },
  { to: '/pay', label: '入群开通' },
  { to: '/status', label: '状态监测' },
  { to: '/board', label: '社区留言' },
]

const SECTION_LINKS = [
  { to: '/#features', label: '核心功能' },
  { to: '/#bot-intro', label: '机体说明' },
  { to: '/#pricing', label: '价格方案' },
  { to: '/#policy', label: '服务条例' },
  { to: '/#contact', label: '联系入群' },
]

export function Footer({ onOpenCredits, onReplayIntro }: FooterProps) {
  return (
    <footer className="relative border-t border-[rgba(197,174,121,0.16)] bg-[rgba(11,14,19,0.88)] py-14 text-stone">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img src={markLight} alt="" width={38} height={38} className="h-9 w-9 object-contain opacity-90" />
              <div>
                <p className="font-serif text-lg font-bold tracking-[0.16em] text-pearl">月弦阁</p>
                <p className="font-latin-italic text-sm text-gold">Spacetrek Collective · Lahai-Roi Relay</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-pearl">© 2026 秋音Akiyo&amp;F1y/Car · 月弦阁</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[rgba(197,174,121,0.3)] px-4 text-xs text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.08)]"
              >
                <Play className="h-3 w-3" />
                重播开场
              </button>
              <button
                type="button"
                onClick={onOpenCredits}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/12 px-4 text-xs text-stone transition-colors hover:border-gold hover:text-gold"
              >
                <HeartHandshake className="h-3.5 w-3.5 text-gold" />
                开源项目致谢
              </button>
            </div>
          </div>

          <nav aria-label="子页面导航" className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.22em] text-gold">频道页面</p>
            <ul className="mt-4 space-y-2.5 text-xs">
              {PAGE_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="首页板块导航" className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.22em] text-gold">首页板块</p>
            <ul className="mt-4 space-y-2.5 text-xs">
              {SECTION_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="外部链接" className="lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.22em] text-gold">外部频段</p>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a
                  href={EXTERNAL_LINKS.qqGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gold"
                >
                  QQ 用户群
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.apiPricing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gold"
                >
                  API 模型广场
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.mcServer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gold"
                >
                  免费 MC 服务器（NachoNeko）
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 text-[11px] leading-relaxed text-stone sm:flex-row sm:items-center">
          <p className="max-w-[86ch]">
            本页为个人娱乐机器人项目展示站点，不代表库洛游戏官方立场。《鸣潮》角色、徽记与场景素材版权归库洛游戏等原始权利人所有。
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="返回顶部"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start rounded-full border border-[rgba(197,174,121,0.28)] px-3.5 text-xs text-gold transition-colors hover:border-gold sm:self-auto"
          >
            顶部
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
