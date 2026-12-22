import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { Check, X } from 'lucide-react'

interface ToastItem {
  id: number
  message: string
}

interface ToastContextValue {
  pushToast: (message: string) => void
  copyAndToast: (text: string, label?: string) => Promise<void>
}

const ToastContext = createContext<ToastContextValue>({
  pushToast: () => {},
  copyAndToast: async () => {},
})

export function useToast() {
  return useContext(ToastContext)
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to legacy path
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    ta.style.pointerEvents = 'none'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const seq = useRef(0)

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback((message: string) => {
    const id = ++seq.current
    setItems((prev) => [...prev.slice(-2), { id, message }])
    window.setTimeout(() => dismiss(id), 2600)
  }, [dismiss])

  const copyAndToast = useCallback(async (text: string, label?: string) => {
    const ok = await writeClipboard(text)
    if (ok) {
      pushToast(label ? `已复制${label}：${text}` : `已复制：${text}`)
    } else {
      pushToast('复制失败，请手动选中复制')
    }
  }, [pushToast])

  return (
    <ToastContext.Provider value={{ pushToast, copyAndToast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-[70] flex w-full max-w-[92vw] -translate-x-1/2 flex-col items-center gap-2"
      >
        {items.map((t) => (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex max-w-full items-center gap-3 rounded-full border border-[rgba(197,174,121,0.35)] bg-[#12161F] px-4 py-2.5 text-sm text-ivory shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-gold text-[#11141B]">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span className="truncate font-mono text-xs sm:text-[13px]">{t.message}</span>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="关闭提示"
              className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center text-muted-dark transition-colors hover:text-ivory"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
