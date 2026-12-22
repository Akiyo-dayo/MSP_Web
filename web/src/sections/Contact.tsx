import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowUpRight, Copy, X } from 'lucide-react'
import horizon from '@/assets/lahai-roi.webp'
import qrGold from '@/assets/qr-gold.webp'
import logoWide from '@/assets/spacetrek-logo-light.png'
import markLight from '@/assets/spacetrek-mark-light.png'
import { FourPointStar } from '@/components/BrandMarks'
import { EXTERNAL_LINKS, GROUP_NAME, GROUP_NUMBER } from '@/lib/guideData'
import { Link } from '@/lib/router'
import { useToast } from '@/components/Toasts'

export function Contact() {
  const { copyAndToast } = useToast()
  const [qrOpen, setQrOpen] = useState(false)

  return (
    <section id="contact" className="relative overflow-hidden py-[var(--section-pad)]">
      <img
        src={horizon}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40 saturate-[0.85]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D1016] via-[rgba(13,16,22,0.72)] to-[#0D1016]"
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        <div
          className="rounded-3xl border border-[rgba(197,174,121,0.24)] bg-[rgba(14,18,25,0.76)] p-7 shadow-[0_32px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-12 lg:p-16"
          data-reveal
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="section-kicker">
                <FourPointStar size={10} />
                频率接入
              </p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <h2 className="font-serif text-4xl font-bold leading-tight text-pearl sm:text-5xl">联系与入群</h2>
                <span className="font-latin-italic text-2xl text-gold">Frequency Access</span>
              </div>
              <p className="mt-6 max-w-[52ch] text-base leading-[1.85] text-stone sm:text-lg">
                加入用户群，获取最新通知、功能更新与技术支持。
              </p>
              <p className="mt-3 font-serif text-xl font-bold text-gold sm:text-2xl">你的频率，也在群星之中。</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="text-xs text-stone">{GROUP_NAME}</span>
                <span className="font-mono text-base tracking-wider text-pearl tnum">{GROUP_NUMBER}</span>
                <button
                  type="button"
                  onClick={() => copyAndToast(GROUP_NUMBER, '群号')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[rgba(197,174,121,0.3)] px-3 text-xs text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.08)]"
                >
                  <Copy className="h-3 w-3" />
                  复制群号
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={EXTERNAL_LINKS.qqGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-gold"
                >
                  加入用户群
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link to="/board" className="btn-pill btn-outline-gold">
                  社区留言板
                </Link>
              </div>
            </div>

            {/* Obsidian medallion plate — gold QR blends into #12161F seamlessly */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[256px]">
                <div className="relative rounded-3xl border border-[rgba(197,174,121,0.32)] bg-[#12161F] p-5 shadow-[0_28px_70px_rgba(0,0,0,0.5)]">
                  <div
                    className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(70%_55%_at_50%_45%,rgba(197,174,121,0.08),transparent)]"
                    aria-hidden="true"
                  />
                  <div className="relative mb-3 flex items-center justify-between px-0.5">
                    <img src={markLight} alt="" width={22} height={22} className="h-5 w-5 object-contain opacity-90" />
                    <span className="font-mono text-[9px] tracking-[0.22em] text-stone">FREQ PASS</span>
                    <FourPointStar size={10} className="text-gold" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    aria-label="放大查看用户群二维码"
                    className="group relative block w-full cursor-zoom-in rounded-xl focus:outline-none"
                  >
                    <img
                      src={qrGold}
                      alt="月弦阁用户群二维码（暗金版）"
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="aspect-square w-full rounded-xl"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-2.5 mx-auto flex w-fit items-center rounded-full bg-[rgba(13,16,22,0.88)] px-3 py-1 text-[11px] text-gold opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      点击放大扫码
                    </span>
                  </button>

                  <div className="relative mt-3 text-center">
                    <p className="font-latin-italic text-xl text-gold">Scan to Join</p>
                    <p className="mt-0.5 text-xs text-stone">手机 QQ 扫一扫 · 点击二维码可放大</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center" data-reveal>
          <img src={logoWide} alt="深空联合徽记" width={459} height={332} loading="lazy" className="w-44 opacity-80" />
        </div>
      </div>

      {/* Enlarged QR lightbox */}
      <Dialog.Root open={qrOpen} onOpenChange={setQrOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay-anim fixed inset-0 z-40 bg-[rgba(6,8,12,0.8)] backdrop-blur-md" />
          <Dialog.Content className="dialog-anim fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[rgba(197,174,121,0.32)] bg-[#12161F] p-6 text-pearl shadow-[0_32px_100px_rgba(0,0,0,0.65)] focus:outline-none sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <Dialog.Title className="font-serif text-xl font-bold text-pearl">扫码加入用户群</Dialog.Title>
                <Dialog.Description className="mt-1 text-xs text-stone">{GROUP_NAME} · QQ {GROUP_NUMBER}</Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="关闭二维码大图"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-stone transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl bg-[#12161F]">
              <img src={qrGold} alt="放大的月弦阁用户群二维码" width={640} height={640} className="mx-auto aspect-square w-full max-w-[280px]" />
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={EXTERNAL_LINKS.qqGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-gold min-h-[44px] px-5 text-xs"
              >
                一键跳转入群
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => copyAndToast(GROUP_NUMBER, '群号')}
                className="btn-pill btn-outline-gold min-h-[44px] px-4 text-xs"
              >
                <Copy className="h-3 w-3" />
                复制群号
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
