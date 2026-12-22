import { useState } from 'react'
import { ArrowUpRight, BookOpen, Check, Copy, ExternalLink, Radio } from 'lucide-react'
import type { PaidTier } from '@/components/JoinModal'
import { EXTERNAL_LINKS, GROUP_NAME, GROUP_NUMBER } from '@/lib/guideData'
import { Link, useRoute } from '@/lib/router'
import { useToast } from '@/components/Toasts'
import { FourPointStar } from '@/components/BrandMarks'
import { PageHeader } from '@/components/PageHeader'
import { QuickNav } from '@/components/QuickNav'
import qrGold from '@/assets/qr-gold.webp'
import groupAvatar from '@/assets/group-avatar.webp'

type Period = '30' | '365'

const TIERS: {
  name: PaidTier
  latin: string
  p30: string
  p365: string
  features: string[]
  badge?: string
}[] = [
  {
    name: '普通版',
    latin: 'Standard',
    p30: '15',
    p365: '150',
    features: ['包含除 AI 生成外的所有功能', '适合稳定日常群聊使用', '支持后续升级'],
  },
  {
    name: '高级版',
    latin: 'Premium',
    p30: '20',
    p365: '200',
    features: ['包含 AI 对话 + 图像生成等完整核心功能', '订阅超过 3 个月可提供自有账号专用（Astr 版）', '支持后续升级'],
    badge: '推荐',
  },
]

export function PayPage() {
  const route = useRoute()
  const { copyAndToast } = useToast()
  const initialTierParam = new URLSearchParams(route.search).get('tier')
  const [tier, setTier] = useState<PaidTier>(initialTierParam === '普通版' ? '普通版' : '高级版')
  const [period, setPeriod] = useState<Period>('30')

  const currentTier = TIERS.find((t) => t.name === tier) || TIERS[0]
  const currentPrice = period === '30' ? currentTier.p30 : currentTier.p365
  const templateText = `开通版本：${tier}\n用户 QQ 号：\n目标群号：`

  return (
    <div className="page-enter">
      <PageHeader
        kicker="频率接入 · Supply Depot"
        title="入群开通服务"
        latin="Supply Depot"
        description="自助赞赏码已下架，请先加入官方群聊联系管理员办理开通。入群后告知开通版本、用户 QQ 号与目标群号即可，无需线上预付款。"
        backTo="/#pricing"
        backLabel="返回首页价格方案"
      >
        <a href={EXTERNAL_LINKS.qqGroupPay} target="_blank" rel="noopener noreferrer" className="btn-pill btn-gold">
          一键跳转入群
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link to="/guide" className="btn-pill btn-outline-gold">
          先查功能再决定
        </Link>
      </PageHeader>

      <section className="pb-12" aria-label="开通办理">
        <div className="shell grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: dark-gold QR medallion */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[420px] rounded-3xl border border-[rgba(197,174,121,0.32)] bg-[#12161F] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.5)] sm:p-8">
              <div className="flex items-center gap-3.5 border-b border-white/[0.08] pb-5">
                <img
                  src={groupAvatar}
                  alt={GROUP_NAME}
                  width={52}
                  height={52}
                  className="h-[52px] w-[52px] rounded-full border border-[rgba(197,174,121,0.35)] object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-bold text-pearl">{GROUP_NAME}</p>
                  <p className="mt-0.5 font-mono text-xs text-gold">QQ GROUP · {GROUP_NUMBER}</p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-[#12161F] p-1">
                <img
                  src={qrGold}
                  alt="月弦阁用户群二维码（暗金版）"
                  width={640}
                  height={640}
                  className="aspect-square w-full rounded-xl"
                />
              </div>

              <p className="mt-4 text-center font-latin-italic text-2xl text-gold">Scan to Join</p>
              <p className="mt-1 text-center text-xs text-stone">打开手机 QQ 扫一扫，或点击按钮直接入群</p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={EXTERNAL_LINKS.qqGroupPay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-gold w-full text-sm"
                >
                  一键跳转入群
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => copyAndToast(GROUP_NUMBER, '群号')}
                  className="btn-pill btn-outline-gold w-full text-sm"
                >
                  <Copy className="h-4 w-4 text-gold" />
                  复制群号 {GROUP_NUMBER}
                </button>
              </div>

              <p className="mt-5 text-center text-xs leading-relaxed text-stone">
                二维码底色与铭牌同源融合 · 扫码链接与下方按钮一致
              </p>
            </div>
          </div>

          {/* Right: tiers, template, links */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1 */}
            <div className="rounded-3xl border border-[rgba(197,174,121,0.2)] bg-[rgba(18,22,31,0.72)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-num text-3xl text-gold">01</span>
                  <h2 className="font-serif text-2xl font-bold text-pearl">选择开通版本</h2>
                </div>

                <div className="inline-flex rounded-full border border-[rgba(197,174,121,0.3)] p-1" role="group" aria-label="高亮计费周期">
                  {(['30', '365'] as Period[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={period === p}
                      onClick={() => setPeriod(p)}
                      className={`min-h-[34px] rounded-full px-4 text-xs transition-colors ${
                        period === p ? 'bg-gold font-medium text-[#11141B]' : 'text-stone hover:text-pearl'
                      }`}
                    >
                      {p === '30' ? '30天' : '365天'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2" role="radiogroup" aria-label="选择付费版本">
                {TIERS.map((t) => {
                  const active = tier === t.name
                  const price = period === '30' ? t.p30 : t.p365
                  const altPrice = period === '30' ? t.p365 : t.p30
                  return (
                    <button
                      key={t.name}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTier(t.name)}
                      className={`flex flex-col rounded-2xl border p-5 text-left transition-all ${
                        active
                          ? 'border-gold bg-[rgba(197,174,121,0.12)] shadow-[0_0_40px_rgba(197,174,121,0.08)]'
                          : 'border-white/10 bg-[#10141C] hover:border-[rgba(197,174,121,0.4)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-latin-italic text-lg text-gold">{t.latin}</span>
                        {t.badge ? (
                          <span className="rounded-full border border-[rgba(197,174,121,0.45)] px-2.5 py-0.5 text-[11px] text-gold">
                            {t.badge}
                          </span>
                        ) : (
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active ? 'border-gold bg-gold text-[#11141B]' : 'border-white/25'
                            }`}
                            aria-hidden="true"
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-bold text-pearl">{t.name}</h3>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="font-num text-5xl font-medium text-gold">¥{price}</span>
                        <span className="text-xs text-stone">/ {period === '30' ? '30天' : '365天'}</span>
                      </div>
                      <p className="mt-1 text-xs text-stone">另一周期参考：{altPrice}元</p>

                      <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-stone">
                        {t.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <span className="mt-2 h-px w-2.5 shrink-0 bg-gold" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  )
                })}
              </div>

              {/* Bespoke paused */}
              <div className="mt-4 rounded-2xl border border-dashed border-white/12 bg-[#10141C] p-5 opacity-80">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-lg font-bold text-pearl">
                      定制版
                      <span className="ml-3 font-latin-italic text-base font-normal text-stone">Bespoke</span>
                    </p>
                    <p className="mt-1.5 text-xs text-stone">
                      支持专属功能与专属账号（NA 版） · 新增第三个群起，每群按 15元/月 向上叠加
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-stone">暂不接单</span>
                </div>
              </div>

              {/* Free trial pointer */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-xs">
                <p className="text-stone">
                  <span className="text-gold">体验版免费：</span>支持免费代挂公用账号，常态开放各游戏面板查询（需遵守群聊要求）。
                </p>
                <Link to="/#trial-rules" className="text-gold underline-offset-4 hover:underline">
                  阅读体验版要求 →
                </Link>
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-3xl border border-[rgba(197,174,121,0.2)] bg-[rgba(18,22,31,0.72)] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="font-num text-3xl text-gold">02</span>
                <h2 className="font-serif text-2xl font-bold text-pearl">入群后告知管理员</h2>
              </div>

              <p className="mt-4 rounded-2xl border border-[rgba(197,174,121,0.26)] bg-[rgba(197,174,121,0.07)] px-5 py-4 text-sm text-pearl">
                请发送：<strong className="font-semibold text-gold">开通版本 · 用户 QQ 号 · 目标群号</strong>
              </p>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#0D1016] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-stone">MESSAGE TEMPLATE · 复制后补全空格即可</span>
                  <button
                    type="button"
                    onClick={() => copyAndToast(templateText, '开通模板')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[rgba(197,174,121,0.32)] px-3 text-xs text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.08)]"
                  >
                    <Copy className="h-3 w-3" />
                    复制模板
                  </button>
                </div>
                <pre className="mt-4 whitespace-pre-wrap font-mono text-sm leading-7 text-pearl">{templateText}</pre>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/[0.03] px-5 py-4">
                <div>
                  <p className="text-xs text-stone">当前选择参考价</p>
                  <p className="mt-1 text-sm font-medium text-pearl">
                    {currentTier.name} · {period === '30' ? '30天' : '365天'} ·{' '}
                    <span className="font-num text-2xl text-gold">¥{currentPrice}</span>
                  </p>
                </div>
                <a href={EXTERNAL_LINKS.qqGroupPay} target="_blank" rel="noopener noreferrer" className="btn-pill btn-gold px-6 text-xs">
                  前往用户群发送
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                to="/guide"
                className="group rounded-2xl border border-[rgba(197,174,121,0.2)] bg-[#12161F] p-5 transition-colors hover:border-gold"
              >
                <BookOpen className="h-4 w-4 text-gold" />
                <p className="mt-3 font-serif text-lg font-bold text-pearl group-hover:text-gold-bright">查阅功能指南</p>
                <p className="mt-1 text-xs text-stone">开通后查询全部可用指令与菜单</p>
              </Link>
              <Link
                to="/status"
                className="group rounded-2xl border border-[rgba(197,174,121,0.2)] bg-[#12161F] p-5 transition-colors hover:border-gold"
              >
                <Radio className="h-4 w-4 text-gold" />
                <p className="mt-3 font-serif text-lg font-bold text-pearl group-hover:text-gold-bright">查看状态监测</p>
                <p className="mt-1 text-xs text-stone">实时确认服务节点在线与维护情况</p>
              </Link>
            </div>

            {/* API info */}
            <div className="rounded-3xl border border-white/[0.08] bg-[rgba(16,20,28,0.6)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium tracking-wider text-gold">API 付费相关信息</p>
                <FourPointStar size={12} className="text-gold" />
              </div>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="sm:border-l sm:border-white/10 sm:pl-5">
                  <p className="text-xs text-stone">模型广场</p>
                  <a
                    href={EXTERNAL_LINKS.apiPricing}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 break-all font-mono text-xs text-pearl underline decoration-[rgba(197,174,121,0.6)] underline-offset-4 hover:text-gold"
                  >
                    newapi.akiyo.fun/pricing
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
                <div className="sm:border-l sm:border-white/10 sm:pl-5">
                  <p className="text-xs text-stone">充值比例</p>
                  <p className="mt-1 font-num text-4xl font-medium text-pearl">1:1</p>
                </div>
                <div className="sm:border-l sm:border-white/10 sm:pl-5">
                  <p className="text-xs text-stone">免费模型</p>
                  <p className="mt-2 text-sm text-pearl">含免费模型</p>
                  <button
                    type="button"
                    onClick={() => copyAndToast(EXTERNAL_LINKS.apiPricing, '模型广场链接')}
                    className="mt-2 inline-flex min-h-[32px] items-center gap-1 text-xs text-stone transition-colors hover:text-gold"
                  >
                    <Copy className="h-3 w-3" />
                    复制广场链接
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickNav current="pay" />
    </div>
  )
}
