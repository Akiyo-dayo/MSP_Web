import { useEffect, useMemo, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowLeft, ArrowUpRight, Copy, Image as ImageIcon, Search, X } from 'lucide-react'
import {
  EXTERNAL_LINKS,
  GUIDE_CATEGORIES,
  resolveGuideImage,
  type GuideItem,
} from '@/lib/guideData'
import { useToast } from './Toasts'

interface GuideModalProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  initialQuery?: string
  initialCategory?: string
}

interface PreviewState {
  src: string
  title: string
}

const CATEGORY_NAMES = GUIDE_CATEGORIES.map((c) => c.category)

export function GuideModal({ open, onOpenChange, initialQuery = '', initialCategory = '' }: GuideModalProps) {
  const { copyAndToast } = useToast()
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState('全部')
  const [preview, setPreview] = useState<PreviewState | null>(null)

  useEffect(() => {
    if (open) {
      setQuery(initialQuery)
      setActiveCat(initialCategory && CATEGORY_NAMES.includes(initialCategory) ? initialCategory : '全部')
      setPreview(null)
    }
  }, [open, initialQuery, initialCategory])

  const filteredItems = useMemo<GuideItem[]>(() => {
    const q = query.trim().toLowerCase()
    const out: GuideItem[] = []
    for (const cat of GUIDE_CATEGORIES) {
      if (activeCat !== '全部' && cat.category !== activeCat) continue
      for (const item of cat.items) {
        const hay = `${item.name} ${item.pluginId} ${item.description} ${item.keywords} ${item.commands.join(' ')} ${item.category}`.toLowerCase()
        if (!q || hay.includes(q)) out.push(item)
      }
    }
    return out
  }, [query, activeCat])

  const activeCardImages = useMemo(() => {
    const cat = GUIDE_CATEGORIES.find((c) => c.category === activeCat)
    return cat?.cardImages || []
  }, [activeCat])

  const hasFilter = query.trim().length > 0 || activeCat !== '全部'

  const clearFilters = () => {
    setQuery('')
    setActiveCat('全部')
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-anim fixed inset-0 z-40 bg-[rgba(6,8,12,0.78)] backdrop-blur-md" />
        <Dialog.Content
          onEscapeKeyDown={(e) => {
            if (preview) {
              e.preventDefault()
              setPreview(null)
            }
          }}
          className="dialog-anim fixed left-1/2 top-1/2 z-50 flex h-[88dvh] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-[rgba(197,174,121,0.3)] bg-[#0D1016] text-pearl shadow-[0_32px_100px_rgba(0,0,0,0.65)] focus:outline-none"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[rgba(197,174,121,0.16)] px-5 py-5 sm:px-8">
            <div className="min-w-0">
              <p className="text-xs tracking-[0.24em] text-gold">深空文献中心</p>
              <Dialog.Title className="mt-1.5 font-serif text-2xl font-bold text-pearl">
                {preview ? preview.title : '功能指南 · 检索档案'}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs leading-relaxed text-stone sm:text-sm">
                {preview
                  ? '原站功能菜单预览图 · 按 Esc 或点击下方按钮返回列表'
                  : '覆盖 AI 对话、游戏、管理、信息查询等能力。可直接搜索插件名、关键词或命令。'}
              </Dialog.Description>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              {preview && (
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-[rgba(197,174,121,0.3)] px-3.5 text-xs text-gold transition-colors hover:border-gold sm:inline-flex"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  返回列表
                </button>
              )}
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="关闭功能指南"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-stone transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>
          </div>

          {preview ? (
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="paper-dots flex-1 overflow-auto bg-[#10141C] p-4 sm:p-6">
                <img
                  src={preview.src}
                  alt={preview.title}
                  className="mx-auto h-auto max-w-full rounded-lg border border-white/10 object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[rgba(197,174,121,0.16)] px-5 py-3 sm:px-8">
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-gold transition-colors hover:text-gold-bright"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  返回档案列表
                </button>
                <span className="font-mono text-[10px] tracking-widest text-stone">ESC TO BACK</span>
              </div>
            </div>
          ) : (
            <>
              {/* Search & filters */}
              <div className="border-b border-white/[0.07] px-5 pt-4 sm:px-8">
                <label htmlFor="guide-search-input" className="mb-2 block text-xs tracking-wider text-stone">
                  检索档案
                </label>
                <div className="flex items-center rounded-full border border-[rgba(197,174,121,0.28)] bg-white/[0.03] transition-colors focus-within:border-gold">
                  <Search className="ml-4 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <input
                    id="guide-search-input"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="输入插件名、关键词或命令，如：小千来点 / 签到 / 海龟汤"
                    className="h-12 w-full bg-transparent px-3 text-sm text-pearl placeholder:text-stone focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="清空搜索词"
                      className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-stone transition-colors hover:text-pearl"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-3" role="group" aria-label="按功能分类筛选">
                  {['全部', ...CATEGORY_NAMES].map((cat) => {
                    const active = activeCat === cat
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveCat(cat)}
                        className={`min-h-[38px] shrink-0 rounded-full border px-3.5 text-xs transition-colors ${
                          active
                            ? 'border-gold bg-gold font-medium text-[#11141B]'
                            : 'border-white/10 text-stone hover:border-[rgba(197,174,121,0.4)] hover:text-pearl'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between pb-3 text-xs text-stone">
                  <span>{hasFilter ? `匹配 ${filteredItems.length} 条档案` : `共 ${filteredItems.length} 条插件档案`}</span>
                  {activeCardImages.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreview({
                          src: resolveGuideImage(activeCardImages[0].src),
                          title: activeCardImages[0].label,
                        })
                      }
                      className="inline-flex min-h-[32px] items-center gap-1.5 text-gold underline-offset-4 hover:underline"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      {activeCardImages[0].label}
                    </button>
                  )}
                </div>
              </div>

              {/* Results */}
              <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-8">
                {filteredItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[rgba(197,174,121,0.3)] py-16 text-center">
                    <p className="font-serif text-lg font-bold text-pearl">未检索到匹配档案</p>
                    <p className="mt-2 text-sm text-stone">试试更换关键词（如「绘图」「签到」「汤」），或清除当前分类筛选。</p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="btn-pill btn-outline-gold mt-6 min-h-[44px] px-5 text-xs"
                    >
                      清空检索条件
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                    {filteredItems.map((item, idx) => (
                      <article
                        key={`${item.name}-${item.pluginId || idx}`}
                        className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-colors hover:border-[rgba(197,174,121,0.3)]"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <h3 className="font-serif text-lg font-bold text-pearl">{item.name}</h3>
                          {item.pluginId && (
                            <span className="max-w-full break-all rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-stone">
                              {item.pluginId}
                            </span>
                          )}
                        </div>

                        {item.description && (
                          <p className="mt-2 text-[13px] leading-relaxed text-stone">{item.description}</p>
                        )}

                        {item.commands.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.commands.map((cmd) => (
                              <button
                                key={cmd}
                                type="button"
                                onClick={() => copyAndToast(cmd, '指令')}
                                title={`点击复制指令：${cmd}`}
                                className="group inline-flex min-h-[36px] max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-left font-mono text-xs text-pearl transition-colors hover:border-gold hover:text-gold"
                              >
                                <span className="break-all">{cmd}</span>
                                <Copy className="h-3 w-3 shrink-0 text-stone group-hover:text-gold" />
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="mt-auto flex items-center justify-between gap-3 pt-3.5">
                          <span className="text-[11px] text-stone">{item.category}</span>
                          {item.image && (
                            <button
                              type="button"
                              onClick={() =>
                                setPreview({
                                  src: resolveGuideImage(item.image),
                                  title: `${item.name} · ${item.imageLabel || '预览图'}`,
                                })
                              }
                              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[rgba(197,174,121,0.32)] px-3 text-xs text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.08)]"
                            >
                              <ImageIcon className="h-3.5 w-3.5" />
                              {item.imageLabel || '查看使用方法'}
                            </button>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(197,174,121,0.16)] px-5 py-3.5 sm:px-8">
                <p className="text-xs text-stone">点击指令即可复制 · 在群聊中发送使用</p>
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={EXTERNAL_LINKS.guide}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 text-xs text-stone transition-colors hover:text-gold"
                  >
                    原站网页版指南
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={EXTERNAL_LINKS.qqGroup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-gold min-h-[40px] px-4 text-xs"
                  >
                    入群体验
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
