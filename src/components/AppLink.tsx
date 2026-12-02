import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { normalizePath, scrollToHash } from '../lib/pages'

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
  children: ReactNode
  onNavigate?: () => void
}

export default function AppLink({ href, children, onNavigate, onClick, ...rest }: AppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const url = new URL(href, window.location.href)
    if (url.origin !== window.location.origin) return

    event.preventDefault()
    onNavigate?.()

    const next = `${url.pathname}${url.search}${url.hash}`
    const currentPath = normalizePath(window.location.pathname)
    const nextPath = normalizePath(url.pathname)

    if (currentPath === nextPath) {
      if (url.hash) {
        scrollToHash(url.hash)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      window.history.pushState(null, '', next)
      return
    }

    window.history.pushState(null, '', next)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
