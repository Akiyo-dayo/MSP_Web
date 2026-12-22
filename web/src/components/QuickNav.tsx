import { ArrowUpRight, BookOpen, Coins, Gamepad2, MessageSquare, Radio } from 'lucide-react'
import { Link } from '@/lib/router'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { FourPointStar } from '@/components/BrandMarks'

export type ChannelKey = 'guide' | 'pay' | 'status' | 'board'

interface QuickNavProps {
  current: ChannelKey
}

const CHANNELS = [
  { key: 'guide', to: '/guide', label: '功能指南', sub: 'Archive Library', desc: '检索全部插件指令与菜单预览', icon: BookOpen },
  { key: 'pay', to: '/pay', label: '入群开通', sub: 'Supply Depot', desc: '版本价格、扫码入群与开通模板', icon: Coins },
  { key: 'status', to: '/status', label: '状态监测', sub: 'Node Monitor', desc: '实时节点可用性与冻结解封明细', icon: Radio },
  { key: 'board', to: '/board', label: '社区留言', sub: 'Comm Channel', desc: '向中继站发送你的频率与反馈', icon: MessageSquare },
] as const

export function QuickNav({ current }: QuickNavProps) {
  const others = CHANNELS.filter((c) => c.key !== current)

  return (
    <section className="pb-[var(--section-pad)] pt-4" aria-labelledby="quick-nav-title">
      <div className="shell">
        <div className="rounded-3xl border border-[rgba(197,174,121,0.2)] bg-[rgba(16,20,28,0.66)] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-kicker">
                <FourPointStar size={10} />
                频率导航
              </p>
              <h2 id="quick-nav-title" className="mt-2 font-serif text-2xl font-bold text-pearl">
                切换中继频段
                <span className="ml-3 font-latin-italic text-xl font-normal text-gold">Quick Channels</span>
              </h2>
            </div>
            <Link to="/#pricing" className="inline-flex min-h-[38px] items-center gap-1.5 text-xs text-gold hover:underline">
              返回首页价格方案
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c) => {
              const Icon = c.icon
              return (
                <Link
                  key={c.key}
                  to={c.to}
                  className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#12161F] p-5 transition-colors hover:border-[rgba(197,174,121,0.45)] hover:bg-[#151A24]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-gold" />
                    <ArrowUpRight className="h-3.5 w-3.5 text-stone transition-colors group-hover:text-gold" />
                  </div>
                  <p className="mt-4 font-serif text-lg font-bold text-pearl group-hover:text-gold-bright">{c.label}</p>
                  <p className="mt-0.5 font-latin-italic text-sm text-gold">{c.sub}</p>
                  <p className="mt-2 text-xs leading-relaxed text-stone">{c.desc}</p>
                </Link>
              )
            })}

            <a
              href={EXTERNAL_LINKS.mcServer}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-dashed border-[rgba(197,174,121,0.24)] bg-transparent p-5 transition-colors hover:border-gold"
            >
              <div className="flex items-center justify-between">
                <Gamepad2 className="h-4 w-4 text-gold" />
                <ArrowUpRight className="h-3.5 w-3.5 text-stone transition-colors group-hover:text-gold" />
              </div>
              <p className="mt-4 font-serif text-lg font-bold text-pearl">免费 MC 服务器</p>
              <p className="mt-0.5 font-latin-italic text-sm text-gold">NachoNeko Server</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">前往独立 MC 站点（外部页面）</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
