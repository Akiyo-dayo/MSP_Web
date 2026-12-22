import { useState } from 'react'
import { ArrowUpRight, Copy, ExternalLink } from 'lucide-react'
import { FourPointStar } from '@/components/BrandMarks'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { useToast } from '@/components/Toasts'
import type { PaidTier } from '@/components/JoinModal'

interface PricingProps {
  onOpenJoin: (tier: PaidTier) => void
}

type Period = '30' | '365'

function PricePair({ p30, p365, period, highlightColor = 'text-pearl' }: { p30: string; p365: string; period: Period; highlightColor?: string }) {
  const n30 = p30.replace('¥', '')
  const n365 = p365.replace('¥', '')
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/[0.07] py-6">
      <div>
        <p className="text-xs text-stone">30天</p>
        <p className={`mt-2 flex h-[58px] items-baseline font-num leading-none ${period === '30' ? `text-6xl font-medium ${highlightColor}` : 'text-3xl text-stone'}`}>
          <span className="mr-0.5 text-xl font-normal">¥</span>{n30}
        </p>
      </div>
      <div>
        <p className="text-xs text-stone">365天</p>
        <p className={`mt-2 flex h-[58px] items-baseline font-num leading-none ${period === '365' ? `text-6xl font-medium ${highlightColor}` : 'text-3xl text-stone'}`}>
          <span className="mr-0.5 text-xl font-normal">¥</span>{n365}
        </p>
      </div>
    </div>
  )
}

export function Pricing({ onOpenJoin }: PricingProps) {
  const [period, setPeriod] = useState<Period>('30')
  const { copyAndToast } = useToast()

  return (
    <section id="pricing" className="relative py-[var(--section-pad)]">
      <div className="shell">
        {/* Header */}
        <div data-reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">
              <FourPointStar size={10} />
              补给方案
            </p>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <h2 className="font-serif text-4xl font-bold leading-tight text-pearl sm:text-6xl">价格方案</h2>
              <span className="font-latin-italic text-2xl text-gold sm:text-3xl">Supply Plans</span>
            </div>
            <p className="mt-4 max-w-[60ch] text-base text-stone">按使用场景选择，支持后续升级（定制版目前暂停接单）。</p>
          </div>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <span className="text-xs tracking-wider text-stone">高亮计费周期（两种价格均展示）</span>
            <div className="inline-flex rounded-full border border-[rgba(197,174,121,0.3)] p-1" role="group" aria-label="高亮计费周期">
              {([
                { v: '30', label: '30天' },
                { v: '365', label: '365天' },
              ] as { v: Period; label: string }[]).map((opt) => (
                <button
                  key={opt.v}
                  type="button"
                  aria-pressed={period === opt.v}
                  onClick={() => setPeriod(opt.v)}
                  className={`min-h-[38px] rounded-full px-5 text-sm transition-colors ${
                    period === opt.v
                      ? 'bg-gold font-medium text-[#11141B]'
                      : 'text-stone hover:text-pearl'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4-tier hairline ledger — all in same dark family */}
        <div
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[rgba(197,174,121,0.22)] bg-[rgba(197,174,121,0.16)] sm:grid-cols-2 xl:grid-cols-4"
          data-reveal
        >
          {/* 体验版 */}
          <article className="flex flex-col bg-[#10141C] p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-latin-italic text-xl text-stone">Free</span>
              <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-stone">免费</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-bold text-pearl">体验版</h3>

            <div className="mt-6 border-y border-white/[0.07] py-6">
              <p className="text-xs text-stone">30天 · 365天</p>
              <div className="mt-2 flex h-[58px] items-center">
                <span className="font-serif text-4xl font-bold leading-none text-pearl">免费</span>
              </div>
            </div>

            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-stone">
              {['支持免费代挂公用账号', '常态开放所有游戏面板查询', '覆盖鸣潮、米游、二重、方舟、战双、终末地、三角洲'].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <div className="mb-4 flex min-h-[20px] items-center text-xs">
                <a href="#trial-rules" className="text-gold underline-offset-4 hover:underline">
                  请先阅读「体验版群聊要求」
                </a>
              </div>
              <a
                href={EXTERNAL_LINKS.qqGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-outline-gold w-full px-4 text-sm"
              >
                点击入群
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          {/* 普通版 */}
          <article className="flex flex-col bg-[#10141C] p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-latin-italic text-xl text-stone">Standard</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-bold text-pearl">普通版</h3>

            <PricePair p30="¥15" p365="¥150" period={period} />

            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-stone">
              {['包含除 AI 生成外的所有功能', '适合稳定日常群聊使用'].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <p className="mb-4 flex min-h-[20px] items-center text-xs text-stone">支持后续升级</p>
              <button type="button" onClick={() => onOpenJoin('普通版')} className="btn-pill btn-outline-gold w-full px-4 text-sm">
                入群开通
              </button>
            </div>
          </article>

          {/* 高级版 — soft warm gold glow, still dark */}
          <article
            className="flex flex-col text-pearl"
            style={{ background: 'radial-gradient(120% 55% at 50% 0%, rgba(197,174,121,0.15), transparent 70%), #181C25' }}
          >
            <div className="flex items-center justify-between p-7 pb-0 sm:p-8 sm:pb-0">
              <span className="font-latin-italic text-xl text-gold">Premium</span>
              <span className="rounded-full border border-[rgba(197,174,121,0.45)] px-3 py-0.5 text-xs font-medium text-gold">推荐</span>
            </div>
            <div className="flex flex-1 flex-col p-7 pt-3 sm:p-8 sm:pt-3">
              <h3 className="font-serif text-2xl font-bold text-pearl">高级版</h3>

              <PricePair p30="¥20" p365="¥200" period={period} highlightColor="text-gold" />

              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-pearl">
                {['包含 AI 对话 + 图像生成等完整核心功能', '订阅超过 3 个月可提供自有账号专用（Astr 版）'].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <p className="mb-4 flex min-h-[20px] items-center text-xs text-stone">支持后续升级</p>
                <button type="button" onClick={() => onOpenJoin('高级版')} className="btn-pill btn-gold w-full px-4 text-sm">
                  入群开通
                </button>
              </div>
            </div>
          </article>

          {/* 定制版 — Paused */}
          <article className="flex flex-col bg-[#10141C]" aria-label="定制版（暂不接单）">
            <div className="p-7 pb-0 sm:p-8 sm:pb-0">
              <div className="flex items-center justify-between">
                <span className="font-latin-italic text-xl text-stone">Bespoke</span>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-stone">暂不接单</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-bold text-pearl">定制版</h3>
            </div>
            <div className="flex flex-1 flex-col p-7 pt-6 sm:p-8 sm:pt-6">
              <div className="border-y border-white/[0.07] py-6">
                <p className="text-xs text-stone">30天 · 365天</p>
                <div className="mt-2 flex h-[58px] flex-col justify-center gap-1.5">
                  <s className="font-sans text-[15px] leading-none text-stone">120元定制费</s>
                  <span className="text-xs leading-none text-stone">暂停开放新单</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5 text-xs leading-relaxed text-stone">
                <li>支持专属功能与专属账号（NA 版）</li>
                <li>新增第三个群起，每群按 15元/月 向上叠加</li>
              </ul>

              <div className="mt-auto pt-8">
                <p className="mb-4 flex min-h-[20px] items-center text-xs text-stone">恢复时间另行通知</p>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="btn-pill w-full border border-dashed border-white/15 bg-transparent px-4 text-sm text-stone"
                >
                  暂不接单
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Tip line */}
        <p className="mt-5 text-xs leading-relaxed text-stone" data-reveal>
          <span className="text-gold">体验版</span>请先阅读下方「体验版群聊要求」；定制版目前暂停接单，恢复时间另行通知。
        </p>

        {/* Bottom CTA & API info */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[rgba(197,174,121,0.2)] pt-10 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-5">
            <p className="text-xs leading-relaxed text-stone">原赞赏码已下架 · 点击前往扫码加入群聊并联系管理员开通</p>
            <button type="button" onClick={() => onOpenJoin('普通版')} className="btn-pill btn-gold mt-5">
              入群开通（普通版 / 高级版）
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium tracking-wider text-gold">API 付费相关信息</p>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="sm:border-l sm:border-white/10 sm:pl-5">
                <p className="text-xs text-stone">模型广场</p>
                <a
                  href={EXTERNAL_LINKS.apiPricing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 break-all font-mono text-xs text-pearl underline decoration-[rgba(197,174,121,0.6)] underline-offset-4 transition-colors hover:text-gold"
                >
                  https://newapi.akiyo.fun/pricing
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
                  onClick={() => copyAndToast('https://newapi.akiyo.fun/pricing', '模型广场链接')}
                  className="mt-2 inline-flex min-h-[32px] items-center gap-1 text-xs text-stone transition-colors hover:text-gold"
                >
                  <Copy className="h-3 w-3" />
                  复制广场链接
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trial rules */}
        <article
          id="trial-rules"
          className="mt-14 rounded-2xl border border-[rgba(197,174,121,0.24)] bg-[rgba(16,20,28,0.6)] p-6 sm:p-10"
          aria-labelledby="trial-rules-title"
          data-reveal
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs tracking-[0.24em] text-gold">体验版必读规范</p>
              <h3 id="trial-rules-title" className="mt-2 font-serif text-2xl font-bold text-pearl sm:text-3xl">
                体验版群聊要求
              </h3>
            </div>
            <a
              href={EXTERNAL_LINKS.qqGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-outline-gold min-h-[44px] px-5 text-xs"
            >
              加入用户群
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-pearl sm:text-base">
            <strong className="font-semibold">添加方式：</strong>
            为保持联络，请加入
            <a
              href={EXTERNAL_LINKS.qqGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline decoration-[rgba(197,174,121,0.6)] underline-offset-4 hover:text-gold-bright"
            >
              用户群
            </a>
            。
          </p>
          <p className="mt-2 text-sm leading-relaxed text-stone sm:text-base">
            由于QQ单日群聊发送存在上限约4000条（具体上限未知），要求群聊：
          </p>

          <ol className="mt-6 divide-y divide-white/[0.06] border-y border-white/10">
            {[
              <>
                <strong className="font-semibold text-crimson-text">必须有人使用鸣潮功能！</strong>避免多鸣潮机器人共群。
              </>,
              <>
                为避免抢占友商付费用户，
                <strong className="font-semibold text-crimson-text">不得终止续费其他Bot并改为使用体验版小千，且不得与付费Bot共存！</strong>
              </>,
              <>
                要求群活跃人数达到30+或你是我的熟人，<strong className="font-semibold text-pearl">群主必须知晓</strong>，机器人可能导致刷屏。
              </>,
              <strong className="font-semibold text-pearl">请规范使用</strong>,
            ].map((node, i) => (
              <li key={i} className="flex items-baseline gap-5 py-4 text-sm leading-relaxed text-stone sm:text-base">
                <span className="font-num text-2xl leading-none text-gold">0{i + 1}</span>
                <span>{node}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  )
}
