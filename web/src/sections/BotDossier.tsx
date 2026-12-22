import { ArrowUpRight } from 'lucide-react'
import keyart from '@/assets/startorch-keyart.webp'
import splash from '@/assets/chisa-splash.webp'
import logoLight from '@/assets/spacetrek-logo-light.png'
import { FourPointStar } from '@/components/BrandMarks'

interface BotDossierProps {
  onOpenGuide: (target?: { query?: string; category?: string }) => void
}

const CHAT_MODELS = ['gemini-3.5-flash-lite', 'Gemini 4 Hydrogen', 'Gemini 4 Neon']
const IMAGE_MODELS = ['Gemini 3 Flash Image Preview', 'gpt-image-2', 'nai-diffusion-5-full']

export function BotDossier({ onOpenGuide }: BotDossierProps) {
  return (
    <section id="bot-intro" className="relative">
      {/* Full-bleed cinematic panorama dissolving into ambient dark */}
      <div className="relative h-[360px] w-full overflow-hidden sm:h-[450px] lg:h-[560px]">
        <img
          src={keyart}
          alt="星炬学院主题主视觉：深空联合成员群像"
          width={2000}
          height={659}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center saturate-[0.88]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0D1016] via-[rgba(13,16,22,0.12)] to-[#0D1016]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[rgba(13,16,22,0.92)] via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="shell absolute inset-x-0 bottom-12 text-center sm:bottom-16" data-reveal>
          <p className="font-latin-italic text-2xl text-gold sm:text-3xl">Startorch Academy</p>
          <p className="mt-3 font-serif text-xl font-bold leading-snug text-pearl drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-3xl lg:text-4xl">
            <span className="inline-block">「以求知心为火种，</span>
            <span className="inline-block">高擎照亮文明的炬火。」</span>
          </p>
        </div>
      </div>

      <div className="shell pb-[var(--section-pad)] pt-10 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Gallery plate */}
          <div className="lg:col-span-5" data-reveal>
            <div className="relative mx-auto max-w-[480px]">
              <div className="border border-[rgba(197,174,121,0.26)] p-2.5">
                <div className="relative aspect-[1/1.06] overflow-hidden bg-bg-1">
                  <img
                    src={splash}
                    alt="星炬学院角色主题插画"
                    width={1600}
                    height={1606}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center saturate-[0.92]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,16,22,0.45)] via-transparent to-transparent" aria-hidden="true" />
                  <img
                    src={logoLight}
                    alt=""
                    aria-hidden="true"
                    width={459}
                    height={332}
                    className="absolute bottom-5 right-5 w-24 opacity-85"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between px-0.5">
                <p className="font-latin-italic text-2xl text-gold">Chisa · Starward</p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-stone">STARTORCH ACADEMY</p>
              </div>
            </div>
          </div>

          {/* Model dossier */}
          <div className="lg:col-span-7" data-reveal>
            <p className="section-kicker">
              <FourPointStar size={10} />
              机体档案
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-pearl sm:text-5xl">
              小千 Bot <span className="inline-block">娱乐机器人说明</span>
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-[1.85] text-stone sm:text-[17px]">
              常态部署，群聊与私聊均可使用；建议先阅读
              <a href="#policy" className="mx-1 text-pearl underline decoration-gold decoration-1 underline-offset-[6px] transition-colors hover:text-gold">
                服务条例
              </a>
              与
              <a href="#trial-rules" className="mx-1 text-pearl underline decoration-gold decoration-1 underline-offset-[6px] transition-colors hover:text-gold">
                使用要求
              </a>
              。
            </p>

            <div className="mt-10 border-t border-[rgba(197,174,121,0.18)]">
              {/* AI chat models */}
              <div className="grid grid-cols-1 gap-4 border-b border-[rgba(239,236,228,0.07)] py-7 sm:grid-cols-[130px_1fr] sm:gap-6">
                <p className="pt-1 text-sm font-medium tracking-[0.12em] text-gold">AI 聊天模型</p>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {CHAT_MODELS.map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-pearl"
                      >
                        {m}
                      </span>
                    ))}
                    <span className="rounded-full border border-[rgba(197,174,121,0.42)] bg-[rgba(197,174,121,0.08)] px-3.5 py-2 text-xs font-medium text-gold">
                      动态路由
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-3.5">
                    <svg viewBox="0 0 150 40" className="h-8 w-28 shrink-0" aria-hidden="true">
                      <circle cx="10" cy="8" r="3" fill="#C5AE79" />
                      <circle cx="10" cy="20" r="3" fill="#C5AE79" />
                      <circle cx="10" cy="32" r="3" fill="#C5AE79" />
                      <path d="M13 8 C 36 8, 40 20, 62 20 M13 20 H62 M13 32 C 36 32, 40 20, 62 20" fill="none" stroke="rgba(239,236,228,0.35)" strokeWidth="1" />
                      <rect x="62" y="13" width="14" height="14" transform="rotate(45 69 20)" fill="#D23642" />
                      <path d="M76 20 H128" stroke="#C5AE79" strokeWidth="1.2" />
                      <circle cx="133" cy="20" r="3.5" fill="#EFECE4" />
                    </svg>
                    <p className="text-xs text-stone">三款聊天模型动态路由接入</p>
                  </div>
                </div>
              </div>

              {/* Image models */}
              <div className="grid grid-cols-1 gap-4 border-b border-[rgba(239,236,228,0.07)] py-7 sm:grid-cols-[130px_1fr] sm:gap-6">
                <p className="pt-2 text-sm font-medium tracking-[0.12em] text-gold">绘图模型</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {IMAGE_MODELS.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-pearl"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Embedding model */}
              <div className="grid grid-cols-1 gap-4 border-b border-[rgba(239,236,228,0.07)] py-7 sm:grid-cols-[130px_1fr] sm:gap-6">
                <p className="pt-2 text-sm font-medium tracking-[0.12em] text-gold">嵌入模型</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-pearl">
                    text-embedding-v3
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => onOpenGuide({ category: 'AI功能' })} className="btn-pill btn-gold">
                查看 AI 功能指令
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href="#pricing" className="btn-pill btn-outline-gold">
                查看补给价格
              </a>
            </div>
            <p className="mt-5 text-xs text-stone">AI 图片生成功能视情况开放 · 详细命令请以功能指南与群菜单为准</p>
          </div>
        </div>
      </div>
    </section>
  )
}
