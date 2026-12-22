import { useMemo, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  Compass,
  Copy,
  Dices,
  Gamepad2,
  Image as ImageIcon,
  Layers,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react'
import { EXTERNAL_LINKS, GUIDE_CATEGORIES, resolveGuideImage, type GuideItem } from '@/lib/guideData'
import { Link, useRoute } from '@/lib/router'
import { useToast } from '@/components/Toasts'
import { FourPointStar } from '@/components/BrandMarks'
import { PageHeader } from '@/components/PageHeader'
import { QuickNav } from '@/components/QuickNav'

const CATEGORY_NAMES = GUIDE_CATEGORIES.map((c) => c.category)

function catIcon(cat: string) {
  switch (cat) {
    case 'AI功能':
      return Sparkles
    case 'AI图片生成（视情况开放）':
      return Palette
    case '普通图片插件':
      return ImageIcon
    case '游戏功能':
      return Gamepad2
    case '娱乐互动':
      return Dices
    case '管理工具':
      return ShieldCheck
    case '信息查询':
      return Compass
    default:
      return Layers
  }
}

interface PreviewState {
  src: string
  title: string
  subtitle: string
}

export function GuidePage() {
  const { copyAndToast } = useToast()
  const route = useRoute()

  const initialParams = useMemo(() => new URLSearchParams(route.search), [route.search])
  const initialCat = initialParams.get('cat') || initialParams.get('category') || ''
  const initialQuery = initialParams.get('q') || initialParams.get('query') || ''

  const [query, setQuery] = useState(initialQuery)
  const [activeCat, setActiveCat] = useState(CATEGORY_NAMES.includes(initialCat) ? initialCat : '全部')
  const [preview, setPreview] = useState<PreviewState | null>(null)

  const syncUrl = (q: string, cat: string) => {
    const params = new URLSearchParams()
    if (q.trim()) params.set('q', q.trim())
    if (cat !== '全部') params.set('cat', cat)
    const qs = params.toString()
    window.history.replaceState(window.history.state, '', `/guide${qs ? `?${qs}` : ''}`)
  }

  const handleQuery = (q: string) => {
    setQuery(q)
    syncUrl(q, activeCat)
  }

  const handleCat = (cat: string) => {
    setActiveCat(cat)
    syncUrl(query, cat)
  }

  const overviewCat = GUIDE_CATEGORIES.find((c) => c.category === '快速功能总览')
  const helperPreview = overviewCat?.cardImages?.[0]
    ? { src: resolveGuideImage(overviewCat.cardImages[0].src), label: overviewCat.cardImages[0].label }
    : null
  const dfItem = useMemo(() => {
    for (const c of GUIDE_CATEGORIES) {
      const found = c.items.find((i) => i.image && i.image.includes('DFHelp'))
      if (found) return found
    }
    return undefined
  }, [])
  const dfPreview = dfItem ? { src: resolveGuideImage(dfItem.image), label: dfItem.imageLabel || '帮助系统菜单' } : null

  const featuredCategories = GUIDE_CATEGORIES.filter((c) => c.category !== '快速功能总览')

  const filteredItems = useMemo<GuideItem[]>(() => {
    const q = query.trim().toLowerCase()
    const out: GuideItem[] = []
    for (const cat of GUIDE_CATEGORIES) {
      if (activeCat !== '全部' && cat.category !== activeCat) continue
      for (const item of cat.items) {
        const hay =
          `${item.name} ${item.pluginId} ${item.description} ${item.keywords} ${item.commands.join(' ')} ${item.category}`.toLowerCase()
        if (!q || hay.includes(q)) out.push(item)
      }
    }
    return out
  }, [query, activeCat])

  const isFlatView = query.trim().length > 0 || activeCat !== '全部'

  const groupedResults = useMemo(() => {
    return GUIDE_CATEGORIES.map((cat) => ({
      category: cat.category,
      items: cat.items.filter((item) => filteredItems.includes(item)),
    })).filter((g) => g.items.length > 0)
  }, [filteredItems])

  const clearFilters = () => {
    setQuery('')
    setActiveCat('全部')
    syncUrl('', '全部')
  }

  const jumpToCategory = (cat: string) => {
    handleCat(cat)
    const el = document.getElementById('guide-results')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const renderCard = (item: GuideItem, idx: number) => (
    <article
      key={`${item.name}-${item.pluginId || idx}`}
      className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#12161F] p-5 transition-all duration-200 hover:border-[rgba(197,174,121,0.4)] hover:bg-[#141923]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="font-mono text-[10px] tracking-[0.14em] text-gold">{item.category}</span>
          <h3 className="mt-1 font-serif text-xl font-bold text-pearl">{item.name}</h3>
        </div>
        {item.pluginId && (
          <span className="max-w-[55%] break-all rounded-md border border-white/[0.07] bg-white/[0.04] px-2 py-1 text-right font-mono text-[10px] leading-snug text-stone">
            {item.pluginId}
          </span>
        )}
      </div>

      {item.description && <p className="mt-3 text-[13px] leading-relaxed text-stone">{item.description}</p>}

      {item.commands.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.commands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => copyAndToast(cmd, '指令')}
              title={`点击复制指令：${cmd}`}
              className="inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-lg border border-[rgba(197,174,121,0.2)] bg-[rgba(197,174,121,0.04)] px-2.5 py-1 text-left font-mono text-xs text-pearl transition-colors hover:border-gold hover:text-gold"
            >
              <span className="break-all">{cmd}</span>
              <Copy className="h-3 w-3 shrink-0 text-stone transition-colors group-hover:text-gold" />
            </button>
          ))}
        </div>
      )}

      {item.image && (
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() =>
              setPreview({
                src: resolveGuideImage(item.image),
                title: `${item.name} · 菜单预览`,
                subtitle: item.imageLabel || '功能菜单预览图',
              })
            }
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[rgba(197,174,121,0.3)] px-3 text-xs text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.1)]"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            {item.imageLabel || '查看菜单预览'}
          </button>
        </div>
      )}
    </article>
  )

  return (
    <div className="page-enter">
      <PageHeader
        kicker="深空文献中心 · Database"
        title="功能指南"
        latin="Archive Library"
        description="覆盖 AI 对话、图像生成、游戏、管理与信息查询等能力。共收录全部插件档案与真实指令，可直接搜索插件名、关键词或命令，点击指令即可复制到群聊使用。"
      >
        <a href={EXTERNAL_LINKS.qqGroup} target="_blank" rel="noopener noreferrer" className="btn-pill btn-gold">
          入群体验
          <FourPointStar size={12} />
        </a>
        <Link to="/status" className="btn-pill btn-outline-gold">
          查看节点状态
        </Link>
        <Link to="/pay" className="btn-pill btn-outline-gold">
          入群开通服务
        </Link>
      </PageHeader>

      {/* Visual menu previews */}
      {(helperPreview || dfPreview) && (
        <section className="pb-8" aria-label="功能菜单预览">
          <div className="shell grid grid-cols-1 gap-5 md:grid-cols-2">
            {helperPreview && (
              <button
                type="button"
                onClick={() =>
                  setPreview({ src: helperPreview.src, title: '查看简易菜单', subtitle: '深空联合 Bot 日常快捷指令总览' })
                }
                className="group relative overflow-hidden rounded-2xl border border-[rgba(197,174,121,0.26)] bg-[#12161F] p-5 text-left transition-colors hover:border-gold"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-gold">MENU PREVIEW · 01</p>
                    <p className="mt-1 font-serif text-lg font-bold text-pearl">简易菜单速览</p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(197,174,121,0.3)] text-gold transition-transform group-hover:scale-105">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4 h-44 overflow-hidden rounded-xl border border-white/10 bg-[#0D1016]">
                  <img
                    src={helperPreview.src}
                    alt="简易功能菜单预览缩略图"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-xs text-stone">点击查看高清大图 · 常用功能一图速查</p>
              </button>
            )}

            {dfPreview && dfItem && (
              <button
                type="button"
                onClick={() =>
                  setPreview({ src: dfPreview.src, title: `${dfItem.name} · 指令帮助预览`, subtitle: dfPreview.label })
                }
                className="group relative overflow-hidden rounded-2xl border border-[rgba(197,174,121,0.26)] bg-[#12161F] p-5 text-left transition-colors hover:border-gold"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-gold">MENU PREVIEW · 02</p>
                    <p className="mt-1 font-serif text-lg font-bold text-pearl">{dfItem.name}</p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(197,174,121,0.3)] text-gold transition-transform group-hover:scale-105">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4 h-44 overflow-hidden rounded-xl border border-white/10 bg-[#0D1016]">
                  <img
                    src={dfPreview.src}
                    alt={`${dfItem.name} 指令帮助预览缩略图`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-xs text-stone">
                  {dfItem.pluginId} · {dfPreview.label}
                </p>
              </button>
            )}
          </div>
        </section>
      )}

      {/* Category overview tiles */}
      <section className="pb-10" aria-labelledby="cat-overview-title">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <h2 id="cat-overview-title" className="font-serif text-2xl font-bold text-pearl">
              功能分类总览
              <span className="ml-3 font-latin-italic text-lg font-normal text-gold">Categories</span>
            </h2>
            {activeCat !== '全部' && (
              <button
                type="button"
                onClick={() => handleCat('全部')}
                className="text-xs text-gold underline-offset-4 hover:underline"
              >
                显示全部 {featuredCategories.length + 1} 个分区
              </button>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {featuredCategories.map((cat) => {
              const Icon = catIcon(cat.category)
              const active = activeCat === cat.category
              return (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() => jumpToCategory(active ? '全部' : cat.category)}
                  aria-pressed={active}
                  className={`flex min-h-[112px] flex-col justify-between rounded-2xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-gold bg-[rgba(197,174,121,0.14)] text-pearl'
                      : 'border-white/[0.08] bg-[#12161F] text-pearl hover:border-[rgba(197,174,121,0.4)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`h-4 w-4 ${active ? 'text-gold-bright' : 'text-gold'}`} />
                    <span className="font-num text-xl text-stone">{cat.items.length}</span>
                  </div>
                  <span className="mt-3 text-xs font-medium leading-snug">{cat.category}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sticky search & filter bar */}
      <div className="sticky top-[80px] z-20 border-y border-[rgba(197,174,121,0.16)] bg-[rgba(13,16,22,0.9)] backdrop-blur-xl">
        <div className="shell py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-1 items-center rounded-full border border-[rgba(197,174,121,0.3)] bg-[#12161F] transition-colors focus-within:border-gold">
              <Search className="ml-4 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <label htmlFor="guide-page-search" className="sr-only">
                检索功能档案
              </label>
              <input
                id="guide-page-search"
                type="search"
                value={query}
                onChange={(e) => handleQuery(e.target.value)}
                placeholder="搜索插件名、关键词或命令，如：小千来点 / 签到 / 海龟汤"
                className="h-12 w-full bg-transparent px-3 text-sm text-pearl placeholder:text-stone focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQuery('')}
                  aria-label="清空搜索词"
                  className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-stone hover:text-pearl"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 text-xs text-stone lg:justify-end">
              <span className="font-mono tracking-wider text-gold tnum">
                {query.trim() ? `MATCH · ${filteredItems.length} 条档案` : `INDEX · ${filteredItems.length} / ${GUIDE_CATEGORIES.reduce((n, c) => n + c.items.length, 0)}`}
              </span>
              {isFlatView && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-[36px] rounded-full border border-white/10 px-3 text-xs text-stone transition-colors hover:border-gold hover:text-gold"
                >
                  重置筛选
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1" role="group" aria-label="按分类筛选档案">
            {['全部', ...CATEGORY_NAMES].map((cat) => {
              const active = activeCat === cat
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCat(cat)}
                  className={`min-h-[36px] shrink-0 rounded-full border px-3.5 text-xs transition-colors ${
                    active
                      ? 'border-gold bg-gold font-medium text-[#11141B]'
                      : 'border-white/10 bg-transparent text-stone hover:border-[rgba(197,174,121,0.4)] hover:text-pearl'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      <section id="guide-results" className="scroll-mt-[210px] py-12 sm:py-14" aria-live="polite">
        <div className="shell">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[rgba(197,174,121,0.3)] bg-[rgba(18,22,31,0.5)] px-6 py-20 text-center">
              <FourPointStar size={26} className="text-gold" />
              <p className="mt-4 font-serif text-2xl font-bold text-pearl">未检索到匹配档案</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-stone">
                试试更换关键词（如「绘图」「签到」「汤」「天气」），或清除当前分类筛选。
              </p>
              <button type="button" onClick={clearFilters} className="btn-pill btn-outline-gold mt-6">
                清空检索条件
              </button>
            </div>
          ) : isFlatView ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredItems.map(renderCard)}</div>
          ) : (
            <div className="space-y-14">
              {groupedResults.map((group, gi) => (
                <section key={group.category} aria-label={group.category}>
                  <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[rgba(197,174,121,0.16)] pb-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-num text-3xl text-gold">0{gi + 1}</span>
                      <h2 className="font-serif text-2xl font-bold text-pearl sm:text-3xl">{group.category}</h2>
                    </div>
                    <span className="font-mono text-xs text-stone">{group.items.length} 项</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {group.items.map(renderCard)}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <QuickNav current="guide" />

      <Dialog.Root open={!!preview} onOpenChange={(open) => !open && setPreview(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay-anim fixed inset-0 z-40 bg-[rgba(5,7,11,0.85)] backdrop-blur-md" />
          <Dialog.Content className="dialog-anim fixed left-1/2 top-1/2 z-50 flex max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-[rgba(197,174,121,0.32)] bg-[#12161F] text-pearl shadow-[0_32px_100px_rgba(0,0,0,0.7)] focus:outline-none">
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(197,174,121,0.16)] px-6 py-4">
              <div>
                <Dialog.Title className="font-serif text-xl font-bold text-pearl">{preview?.title}</Dialog.Title>
                <Dialog.Description className="mt-0.5 text-xs text-stone">{preview?.subtitle}</Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="关闭预览图"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-stone transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>
            <div className="flex-1 overflow-auto bg-[#0C0F15] p-4 sm:p-6">
              {preview && (
                <img
                  src={preview.src}
                  alt={preview.title}
                  className="mx-auto h-auto max-w-full rounded-xl border border-white/10 bg-white object-contain"
                />
              )}
            </div>
            <div className="flex items-center justify-between border-t border-[rgba(197,174,121,0.16)] px-6 py-3 text-xs text-stone">
              <span>菜单预览图来自原站公开资料 · 按 Esc 或点击关闭返回</span>
              <Dialog.Close asChild>
                <button type="button" className="text-gold hover:underline">
                  返回档案列表
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
