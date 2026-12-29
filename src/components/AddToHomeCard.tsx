import { useEffect, useState } from 'react'
import { Download, Share, X } from 'lucide-react'
import { hasNativeInstallPrompt, promptNativeInstall } from '../lib/install-prompt'
import { A2HS_KEY, isAndroidBrowser, isIphoneSafari, readUnlock } from '../lib/unlock'

function androidInstructions() {
  const ua = window.navigator.userAgent
  if (/SamsungBrowser/i.test(ua)) {
    return 'Open the menu, tap Add page to, then Home screen.'
  }
  if (/Firefox/i.test(ua)) {
    return 'Open the menu, tap Install, then Home screen.'
  }
  return 'Open the menu, tap Install app or Add to Home screen.'
}

export default function AddToHomeCard({
  visible,
  onDismiss,
}: {
  visible: boolean
  onDismiss: () => void
}) {
  const [canInstall, setCanInstall] = useState(() => hasNativeInstallPrompt())
  const android = typeof window !== 'undefined' && isAndroidBrowser()

  useEffect(() => {
    const onAvailable = () => setCanInstall(true)
    window.addEventListener('mealmate-install-available', onAvailable)
    return () => window.removeEventListener('mealmate-install-available', onAvailable)
  }, [])

  if (!visible) return null

  return (
    <aside className="a2hs-card" role="dialog" aria-labelledby="a2hs-title">
      <button type="button" className="a2hs-close" onClick={onDismiss} aria-label="Dismiss install tip">
        <X size={16} />
      </button>
      <div className="a2hs-icon" aria-hidden="true">
        {android ? <Download size={22} /> : <Share size={22} />}
      </div>
      <div>
        <p className="a2hs-kicker">{android ? 'Keep MealMate on your phone' : 'Keep MealMate on your iPhone'}</p>
        <h2 id="a2hs-title">
          {android
            ? canInstall
              ? 'Install MealMate'
              : 'Add MealMate to your Home screen'
            : 'Tap Share, then Add to Home Screen'}
        </h2>
        <p>
          {android
            ? canInstall
              ? 'Install the app and it opens straight to My Cookbook.'
              : androidInstructions()
            : 'Stay on My Cookbook, then add it. The Home Screen app opens unlocked.'}
        </p>
        {android && canInstall && (
          <button
            type="button"
            className="a2hs-install"
            onClick={async () => {
              const installed = await promptNativeInstall()
              if (installed) onDismiss()
            }}
          >
            Install MealMate
          </button>
        )}
      </div>
    </aside>
  )
}

export function shouldShowAddToHome() {
  if (!readUnlock()) return false
  if (!isIphoneSafari() && !isAndroidBrowser()) return false
  return localStorage.getItem(A2HS_KEY) !== '1'
}

export function dismissAddToHome() {
  localStorage.setItem(A2HS_KEY, '1')
}
