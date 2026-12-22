import * as Dialog from '@radix-ui/react-dialog'
import { ArrowUpRight, Check, Copy, X } from 'lucide-react'
import { EXTERNAL_LINKS, GROUP_NAME, GROUP_NUMBER } from '@/lib/guideData'
import { useToast } from './Toasts'
import qrGold from '@/assets/qr-gold.webp'
import groupAvatar from '@/assets/group-avatar.webp'

export type PaidTier = '普通版' | '高级版'

interface JoinModalProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  tier: PaidTier
  onTierChange: (t: PaidTier) => void
}

export function JoinModal({ open, onOpenChange, tier, onTierChange }: JoinModalProps) {
  const { copyAndToast } = useToast()

  const templateText = `开通版本：${tier}\n用户 QQ 号：\n目标群号：`

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-anim fixed inset-0 z-40 bg-[rgba(6,8,12,0.78)] backdrop-blur-md" />
        <Dialog.Content className="dialog-anim fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[rgba(197,174,121,0.3)] bg-[#12161F] text-pearl shadow-[0_32px_100px_rgba(0,0,0,0.65)] focus:outline-none">
          <div className="flex items-start justify-between border-b border-[rgba(197,174,121,0.16)] px-6 py-6 sm:px-8">
            <div>
              <p className="text-xs tracking-[0.24em] text-gold">深空联合补给处</p>
              <Dialog.Title className="mt-2 font-serif text-2xl font-bold text-pearl sm:text-3xl">入群开通服务</Dialog.Title>
              <Dialog.Description className="mt-1.5 text-sm text-stone">
                自助赞赏码已下架，请先加入官方群聊联系管理员办理开通
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="关闭入群开通窗口"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-stone transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-[260px_1fr] md:gap-8">
            {/* QR column */}
            <div className="rounded-2xl border border-[rgba(197,174,121,0.24)] bg-[#12161F] p-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <img src={groupAvatar} alt="" width={38} height={38} className="h-10 w-10 rounded-full border border-white/10" />
                <div className="min-w-0">
                  <p className="truncate font-serif text-sm font-bold text-pearl">{GROUP_NAME}</p>
                  <p className="font-mono text-[10px] text-stone">QQ · {GROUP_NUMBER}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center rounded-xl bg-[#12161F]">
                <img src={qrGold} alt="星炬学院新生部用户群二维码" width={640} height={640} className="aspect-square w-full max-w-[200px]" />
              </div>
              <p className="mt-3 text-center font-latin-italic text-base text-gold">Scan to Join · 手机 QQ 扫一扫</p>
            </div>

            {/* Details column */}
            <div className="flex flex-col">
              <p className="text-sm font-medium text-pearl">选择开通版本</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5" role="group" aria-label="选择开通版本">
                {(['普通版', '高级版'] as PaidTier[]).map((t) => {
                  const active = tier === t
                  const price = t === '普通版' ? '15' : '20'
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onTierChange(t)}
                      className={`flex min-h-[68px] flex-col items-start justify-center rounded-2xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-gold bg-[rgba(197,174,121,0.12)] text-gold'
                          : 'border-white/10 bg-white/[0.02] text-pearl hover:border-[rgba(197,174,121,0.35)]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-sm font-medium">
                        {active && <Check className="h-3.5 w-3.5" />}
                        {t}
                      </span>
                      <span className="mt-1 text-base font-medium tnum">{price}元/月</span>
                    </button>
                  )
                })}
              </div>
              <p className="mt-2.5 text-xs text-stone">定制版目前暂停接单 · 365天价格：普通版 150元 / 高级版 200元</p>

              <div className="mt-5 rounded-xl bg-white/[0.03] px-4 py-3">
                <p className="text-sm font-medium text-pearl">入群后请告知管理员：</p>
                <p className="mt-1 font-mono text-xs text-stone">开通版本 · 用户 QQ 号 · 目标群号</p>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-stone">开通信息模板（复制后补全 QQ 与群号）</span>
                  <button
                    type="button"
                    onClick={() => copyAndToast(templateText, '开通信息模板')}
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-2.5 text-xs text-pearl transition-colors hover:border-gold hover:text-gold"
                  >
                    <Copy className="h-3 w-3" />
                    复制模板
                  </button>
                </div>
                <pre className="mt-2.5 whitespace-pre-wrap font-mono text-xs leading-relaxed text-pearl">{templateText}</pre>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={EXTERNAL_LINKS.qqGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-gold flex-1 px-4 text-sm"
                >
                  一键跳转入群
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => copyAndToast(GROUP_NUMBER, '群号')}
                  className="btn-pill btn-outline-gold px-5 text-sm"
                >
                  复制群号
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone">
                <span>群号：<span className="font-mono text-pearl">{GROUP_NUMBER}</span></span>
                <a
                  href={EXTERNAL_LINKS.pay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] items-center gap-1 transition-colors hover:text-gold"
                >
                  原站开通页
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
