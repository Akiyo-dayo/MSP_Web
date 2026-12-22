import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  LogOut,
  MessageSquare,
  Radio,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { EXTERNAL_LINKS } from '@/lib/guideData'
import { useToast } from '@/components/Toasts'
import { PageHeader } from '@/components/PageHeader'
import { QuickNav } from '@/components/QuickNav'
import { FourPointStar } from '@/components/BrandMarks'
import markLight from '@/assets/spacetrek-mark-light.png'

interface BoardMessage {
  id?: string
  qq: string
  content: string
  timestamp?: string
  reply?: string
  reply_timestamp?: string
}

const API_URL = '/api/community/api/messages'
const QQ_COOKIE = 'community_qq'
const PAGE_SIZE = 15

function getCookie(name: string): string {
  const target = `${name}=`
  for (const c of document.cookie.split(';')) {
    const t = c.trim()
    if (t.indexOf(target) === 0) return decodeURIComponent(t.substring(target.length))
  }
  return ''
}

function setCookie(name: string, value: string, days: number) {
  const d = new Date()
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000)
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;SameSite=Lax`
}

function eraseCookie(name: string) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;SameSite=Lax`
}

function isValidQQ(v: string): boolean {
  return /^\d{5,12}$/.test(v)
}

function QqAvatar({ qq, alt, size = 44 }: { qq: string; alt: string; size?: number }) {
  const valid = isValidQQ(qq)
  const src = valid ? `https://q1.qlogo.cn/g?b=qq&nk=${qq}&s=100` : markLight
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={(e) => {
        const img = e.currentTarget
        if (!img.dataset.fallback) {
          img.dataset.fallback = '1'
          img.src = markLight
        }
      }}
      className="shrink-0 rounded-full border border-[rgba(197,174,121,0.3)] bg-[#0D1016] object-cover"
      style={{ width: size, height: size }}
    />
  )
}

export function BoardPage() {
  const { pushToast } = useToast()

  const [currentQQ, setCurrentQQ] = useState(() => {
    const saved = getCookie(QQ_COOKIE)
    return isValidQQ(saved) ? saved : ''
  })
  const [qqInput, setQqInput] = useState('')
  const [loginError, setLoginError] = useState('')

  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const [messages, setMessages] = useState<BoardMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null)
  const [filterQuery, setFilterQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const fetchMessages = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 7000)
    try {
      const res = await fetch(API_URL, { signal: controller.signal, cache: 'no-store' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      if (!Array.isArray(data)) throw new Error('Invalid messages payload')
      setMessages(data as BoardMessage[])
      setError(false)
      setUpdatedAt(new Date())
    } catch {
      setError(true)
      if (silent) pushToast('留言列表刷新未成功，请稍后重试')
    } finally {
      window.clearTimeout(timer)
      setLoading(false)
    }
  }, [pushToast])

  useEffect(() => {
    fetchMessages()
  }, [fetchMessages])

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    const qq = qqInput.trim()
    if (!isValidQQ(qq)) {
      setLoginError('请输入有效的 QQ 号（5–12 位数字）')
      return
    }
    setCookie(QQ_COOKIE, qq, 30)
    setCurrentQQ(qq)
    setQqInput('')
    setLoginError('')
    pushToast('已进入社区通讯频段')
  }

  const handleLogout = () => {
    eraseCookie(QQ_COOKIE)
    setCurrentQQ('')
    setContent('')
    setSubmitError('')
    pushToast('已退出当前社区身份')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    const trimmed = content.trim()
    if (!trimmed) {
      setSubmitError('留言内容不能为空')
      return
    }
    if (!isValidQQ(currentQQ)) {
      setSubmitError('当前身份信息无效，请重新输入 QQ 号进入社区')
      return
    }

    setSubmitting(true)
    setSubmitError('')
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 12000)

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qq: currentQQ, content: trimmed }),
        signal: controller.signal,
      })
      const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null
      if (res.ok && data && data.success) {
        setContent('')
        pushToast('频率已发送，感谢你的来信')
        await fetchMessages(true)
      } else {
        setSubmitError(data?.message || '留言发送未通过审核或服务端校验，请修改内容后重试')
      }
    } catch {
      setSubmitError('发送请求失败，请检查网络后重试（你输入的内容已保留）')
    } finally {
      window.clearTimeout(timer)
      setSubmitting(false)
    }
  }

  const filteredMessages = useMemo(() => {
    const q = filterQuery.trim().toLowerCase()
    if (!q) return messages
    return messages.filter(
      (m) =>
        String(m.content || '').toLowerCase().includes(q) ||
        String(m.qq || '').toLowerCase().includes(q) ||
        String(m.reply || '').toLowerCase().includes(q),
    )
  }, [messages, filterQuery])

  const shownMessages = filteredMessages.slice(0, visibleCount)
  const validPreviewQQ = isValidQQ(qqInput.trim()) ? qqInput.trim() : ''

  const updatedLabel = updatedAt
    ? `${String(updatedAt.getHours()).padStart(2, '0')}:${String(updatedAt.getMinutes()).padStart(2, '0')}`
    : '--:--'

  return (
    <div className="page-enter">
      <PageHeader
        kicker="通讯频段 · Comm Channel"
        title="社区留言板"
        latin="Comm Channel"
        description="有什么想对我们说的吗？向中继站发送你的频率。使用 QQ 号标识身份后留言，官方回复会附在原留言下方。"
      >
        <a href={EXTERNAL_LINKS.qqGroup} target="_blank" rel="noopener noreferrer" className="btn-pill btn-gold">
          加入 QQ 用户群
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </PageHeader>

      <section className="pb-12" aria-label="留言发布与列表">
        <div className="shell grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: identity & composer */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[rgba(197,174,121,0.28)] bg-[#12161F] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.4)] sm:p-8">
              {!currentQQ ? (
                <form onSubmit={handleLogin} noValidate>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-gold">IDENTITY · 接入身份</span>
                    <Radio className="h-4 w-4 text-gold" />
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-bold text-pearl">进入社区频段</h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    输入你的 QQ 号以显示头像并发送留言。号码仅保存在本机 Cookie 中（30 天有效），可随时退出。
                  </p>

                  <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1016] p-4">
                    {validPreviewQQ ? (
                      <QqAvatar qq={validPreviewQQ} alt="QQ 头像预览" size={48} />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                        <MessageSquare className="h-5 w-5 text-stone" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <label htmlFor="board-qq-input" className="block text-xs text-stone">
                        QQ 号码
                      </label>
                      <input
                        id="board-qq-input"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={12}
                        value={qqInput}
                        onChange={(e) => {
                          setQqInput(e.target.value.replace(/\s/g, ''))
                          if (loginError) setLoginError('')
                        }}
                        placeholder="5–12 位数字"
                        aria-invalid={!!loginError}
                        aria-describedby={loginError ? 'board-qq-error' : undefined}
                        className="mt-1 h-10 w-full rounded-lg border border-white/10 bg-transparent px-3 font-mono text-base tracking-wider text-pearl placeholder:text-stone focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {loginError && (
                    <p id="board-qq-error" role="alert" className="mt-3 text-xs text-[#EE7A83]">
                      {loginError}
                    </p>
                  )}

                  <button type="submit" className="btn-pill btn-gold mt-6 w-full text-sm">
                    进入社区
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                    <div className="flex items-center gap-3">
                      <QqAvatar qq={currentQQ} alt="当前身份头像" size={44} />
                      <div>
                        <p className="text-xs text-stone">当前通讯身份</p>
                        <p className="font-mono text-base font-medium text-pearl tnum">{currentQQ}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/12 px-3 text-xs text-stone transition-colors hover:border-crimson-text hover:text-[#EE7A83]"
                    >
                      <LogOut className="h-3 w-3" />
                      退出
                    </button>
                  </div>

                  <label htmlFor="board-content-input" className="mt-5 block text-sm font-medium text-pearl">
                    发送留言
                  </label>
                  <textarea
                    id="board-content-input"
                    rows={5}
                    maxLength={500}
                    value={content}
                    onChange={(e) => {
                      setContent(e.target.value)
                      if (submitError) setSubmitError('')
                    }}
                    placeholder="写下你的使用反馈、建议或想对中继站说的话…"
                    className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-[#0D1016] p-4 text-sm leading-relaxed text-pearl placeholder:text-stone transition-colors focus:border-gold focus:outline-none"
                  />
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-stone">
                    <span>留言以纯文本安全展示</span>
                    <span className="font-mono tnum">{content.length}/500</span>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-4 rounded-xl border border-[rgba(210,54,66,0.4)] bg-[rgba(210,54,66,0.1)] px-4 py-3 text-xs leading-relaxed text-[#F09097]"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || !content.trim()}
                    className="btn-pill btn-gold mt-5 w-full text-sm disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? '正在发送…' : '发送留言'}
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[rgba(18,22,31,0.6)] p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-gold" />
                <h3 className="font-serif text-lg font-bold text-pearl">通讯须知</h3>
              </div>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-stone">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                  <span>留言内容按纯文本转义渲染，不会执行任何 HTML 或脚本代码。</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                  <span>管理员的回复会以金色描边的 RE 回复块附在原留言下方。</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                  <span>如需即时处理账号开通、冻结或续费问题，建议直接加入 QQ 用户群联系管理员。</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: messages list */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[rgba(197,174,121,0.2)] bg-[rgba(18,22,31,0.72)] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-pearl">通讯记录</h2>
                  <p className="mt-1 text-xs text-stone">
                    共 {messages.length} 条留言 · 同步于 {updatedLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => fetchMessages()}
                  disabled={loading}
                  aria-label="刷新留言列表"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[rgba(197,174,121,0.3)] px-4 text-xs text-gold transition-colors hover:border-gold disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  刷新
                </button>
              </div>

              <div className="mt-5 flex items-center rounded-full border border-white/10 bg-[#0D1016] transition-colors focus-within:border-gold">
                <Search className="ml-4 h-4 w-4 shrink-0 text-gold" />
                <label htmlFor="board-filter-input" className="sr-only">
                  筛选留言
                </label>
                <input
                  id="board-filter-input"
                  type="search"
                  value={filterQuery}
                  onChange={(e) => {
                    setFilterQuery(e.target.value)
                    setVisibleCount(PAGE_SIZE)
                  }}
                  placeholder="在当前留言中筛选内容或 QQ 号…"
                  className="h-11 w-full bg-transparent px-3 text-xs text-pearl placeholder:text-stone focus:outline-none"
                />
              </div>

              <div className="mt-6 space-y-4" aria-live="polite">
                {loading && messages.length === 0 ? (
                  [0, 1, 2].map((i) => (
                    <div key={i} className="h-32 animate-pulse rounded-2xl border border-white/[0.06] bg-[#10141C]" />
                  ))
                ) : error && messages.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[rgba(210,54,66,0.4)] bg-[#0D1016] px-6 py-14 text-center">
                    <Radio className="mx-auto h-7 w-7 text-crimson-text" />
                    <p className="mt-3 font-serif text-lg font-bold text-pearl">暂时无法加载留言列表</p>
                    <p className="mt-1.5 text-xs text-stone">通讯接口暂时未响应，请稍后重试。</p>
                    <button
                      type="button"
                      onClick={() => fetchMessages()}
                      className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[rgba(197,174,121,0.4)] px-4 text-xs text-gold hover:border-gold"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      重新加载
                    </button>
                  </div>
                ) : filteredMessages.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[rgba(197,174,121,0.25)] bg-[#0D1016] px-6 py-14 text-center">
                    <FourPointStar size={22} className="mx-auto text-gold" />
                    <p className="mt-3 font-serif text-lg font-bold text-pearl">
                      {filterQuery.trim() ? '没有匹配的留言' : '暂无留言'}
                    </p>
                    <p className="mt-1 text-xs text-stone">
                      {filterQuery.trim() ? '试试其他关键词或 QQ 号' : '成为第一个留下足迹的人吧'}
                    </p>
                  </div>
                ) : (
                  shownMessages.map((msg, idx) => (
                    <article
                      key={msg.id || `${msg.qq}-${msg.timestamp}-${idx}`}
                      className="rounded-2xl border border-white/[0.08] bg-[#12161F] p-5 transition-colors hover:border-[rgba(197,174,121,0.28)]"
                    >
                      <div className="flex items-center gap-3.5">
                        <QqAvatar qq={String(msg.qq)} alt={`用户 ${msg.qq} 头像`} size={44} />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-sm font-medium text-pearl tnum">{msg.qq}</p>
                          <p className="mt-0.5 font-mono text-[11px] text-stone">{msg.timestamp || ''}</p>
                        </div>
                        <FourPointStar size={10} className="shrink-0 text-gold opacity-60" />
                      </div>

                      <p className="mt-4 whitespace-pre-wrap break-words text-[15px] leading-[1.8] text-pearl">{msg.content}</p>

                      {msg.reply ? (
                        <div className="mt-4 rounded-xl border border-[rgba(197,174,121,0.25)] bg-[rgba(197,174,121,0.07)] px-4 py-3.5">
                          <p className="font-mono text-[10px] tracking-[0.16em] text-gold">
                            RE · 中继站回复{msg.reply_timestamp ? ` · ${msg.reply_timestamp}` : ''}
                          </p>
                          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-pearl">{msg.reply}</p>
                        </div>
                      ) : null}
                    </article>
                  ))
                )}
              </div>

              {visibleCount < filteredMessages.length && (
                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                    className="min-h-[44px] rounded-full border border-[rgba(197,174,121,0.3)] px-6 text-xs text-gold transition-colors hover:border-gold hover:bg-[rgba(197,174,121,0.08)]"
                  >
                    加载更多（剩余 {filteredMessages.length - visibleCount} 条）
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <QuickNav current="board" />
    </div>
  )
}
