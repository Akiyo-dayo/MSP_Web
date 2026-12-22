import { useState } from 'react'
import { Cookie, X } from 'lucide-react'

const CONSENT_COOKIE = 'cookie_consent_accepted'

function hasConsent(): boolean {
  return document.cookie.split(';').some((c) => c.trim().startsWith(`${CONSENT_COOKIE}=`))
}

export function CookieConsent() {
  const [visible, setVisible] = useState(() => !hasConsent())

  if (!visible) return null

  const accept = () => {
    const d = new Date()
    d.setTime(d.getTime() + 365 * 24 * 60 * 60 * 1000)
    document.cookie = `${CONSENT_COOKIE}=true;expires=${d.toUTCString()};path=/;SameSite=Lax`
    setVisible(false)
  }

  return (
    <div
      role="region"
      aria-label="Cookie 提示"
      className="fixed bottom-4 left-4 right-4 z-30 rounded-2xl border border-[rgba(197,174,121,0.3)] bg-[rgba(18,22,31,0.94)] p-4 text-xs text-pearl shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:right-auto sm:max-w-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-gold">
          <Cookie className="h-4 w-4" />
          <span className="font-medium tracking-wider">Cookie 提示</span>
        </div>
        <button
          type="button"
          onClick={accept}
          aria-label="关闭 Cookie 提示"
          className="text-stone transition-colors hover:text-pearl"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-2 leading-relaxed text-stone">本社区使用基本 Cookie 记住您的 QQ 登录状态与偏好设置，不会用于第三方广告追踪。</p>
      <button
        type="button"
        onClick={accept}
        className="mt-3 min-h-[34px] rounded-full bg-gold px-4 text-xs font-medium text-[#11141B] transition-colors hover:bg-gold-bright"
      >
        我知道了
      </button>
    </div>
  )
}
