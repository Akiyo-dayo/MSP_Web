import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'

const ROUTE_EVENT = 'app:route-change'

const PATH_ALIASES: Record<string, string> = {
  '/index': '/',
  '/index.html': '/',
  '/home': '/',
  '/guide.html': '/guide',
  '/pay.html': '/pay',
  '/status.html': '/status',
  '/board.html': '/board',
}

export function normalizePath(rawPath: string): string {
  let p = rawPath || '/'
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return PATH_ALIASES[p] || p
}

function currentSnapshot() {
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  }
}

function scrollToAnchor(hash: string, smooth: boolean, attempt = 0) {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    return
  }
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
    return
  }
  if (attempt < 20) {
    window.requestAnimationFrame(() => scrollToAnchor(hash, smooth, attempt + 1))
  }
}

export function navigate(to: string, options?: { replace?: boolean }) {
  const url = new URL(to, window.location.href)
  const targetPath = normalizePath(url.pathname)
  const samePage = targetPath === normalizePath(window.location.pathname)
  const next = `${targetPath}${url.search}${url.hash}`
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`

  if (next !== current) {
    if (options?.replace) {
      window.history.replaceState(window.history.state, '', next)
    } else {
      window.history.pushState(window.history.state, '', next)
    }
    window.dispatchEvent(new Event(ROUTE_EVENT))
  }

  if (url.hash) {
    window.requestAnimationFrame(() => scrollToAnchor(url.hash, samePage))
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }
}

export function useRoute() {
  const [route, setRoute] = useState(currentSnapshot)

  useEffect(() => {
    const sync = () => setRoute(currentSnapshot())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    window.addEventListener(ROUTE_EVENT, sync)
    sync()
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
      window.removeEventListener(ROUTE_EVENT, sync)
    }
  }, [])

  return route
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  children: ReactNode
}

export function Link({ to, onClick, target, children, ...rest }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (target && target !== '_self') return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
