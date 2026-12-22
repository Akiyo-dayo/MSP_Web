import { useEffect, useState } from 'react'

export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
      (el) => !el.classList.contains('is-inview'),
    )
    if (!els.length) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-inview'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

function formatUtc8(): string {
  const now = new Date(Date.now() + 8 * 3600 * 1000)
  const hh = String(now.getUTCHours()).padStart(2, '0')
  const mm = String(now.getUTCMinutes()).padStart(2, '0')
  const ss = String(now.getUTCSeconds()).padStart(2, '0')
  return `${hh}:${mm}:${ss} UTC+8`
}

export function useClockText(): string {
  const [text, setText] = useState(() => formatUtc8())
  useEffect(() => {
    const id = setInterval(() => setText(formatUtc8()), 1000)
    return () => clearInterval(id)
  }, [])
  return text
}
