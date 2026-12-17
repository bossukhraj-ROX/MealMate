import { useEffect, useState } from 'react'

/**
 * Direction-aware toolbar size, using the same thresholds and frame
 * scheduling as ROX's dock: shrink after a short downward scroll, expand
 * again after a shorter scroll back up or near the top of the page.
 */
export function useToolbarCompact() {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY
    let downwardDistance = 0
    let upwardDistance = 0
    let scheduled = false
    let compactNow = false

    const apply = (next: boolean) => {
      if (next === compactNow) return
      compactNow = next
      setCompact(next)
    }

    const onScroll = () => {
      if (scheduled) return
      scheduled = true
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY
        const delta = currentY - lastScrollY
        if (delta > 2) {
          downwardDistance += delta
          upwardDistance = 0
        }
        if (delta < -2) {
          upwardDistance += Math.abs(delta)
          downwardDistance = 0
        }
        if (currentY > 132 && downwardDistance >= 28) {
          apply(true)
          downwardDistance = 0
        }
        if (currentY < 82 || upwardDistance >= 16) {
          apply(false)
          upwardDistance = 0
        }
        lastScrollY = currentY
        scheduled = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return compact
}
