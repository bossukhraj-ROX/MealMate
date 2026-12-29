import { Share, X } from 'lucide-react'
import { A2HS_KEY, isIphoneSafari, readUnlock } from '../lib/unlock'

export default function AddToHomeCard({
  visible,
  onDismiss,
}: {
  visible: boolean
  onDismiss: () => void
}) {
  if (!visible) return null

  return (
    <aside className="a2hs-card" role="dialog" aria-labelledby="a2hs-title">
      <button type="button" className="a2hs-close" onClick={onDismiss} aria-label="Dismiss add to Home Screen tip">
        <X size={16} />
      </button>
      <div className="a2hs-icon" aria-hidden="true">
        <Share size={22} />
      </div>
      <div>
        <p className="a2hs-kicker">Keep MealMate on your iPhone</p>
        <h2 id="a2hs-title">Tap Share, then Add to Home Screen</h2>
        <p>Open MealMate from the Home Screen and it goes straight to My Cookbook.</p>
      </div>
    </aside>
  )
}

export function shouldShowAddToHome() {
  if (!readUnlock()) return false
  if (!isIphoneSafari()) return false
  return localStorage.getItem(A2HS_KEY) !== '1'
}

export function dismissAddToHome() {
  localStorage.setItem(A2HS_KEY, '1')
}
