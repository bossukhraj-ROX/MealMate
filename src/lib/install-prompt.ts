type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferredPrompt: InstallPromptEvent | null = null

export function listenForInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event as InstallPromptEvent
    window.dispatchEvent(new Event('mealmate-install-available'))
  })
}

export function hasNativeInstallPrompt() {
  return deferredPrompt !== null
}

export async function promptNativeInstall() {
  if (!deferredPrompt) return false
  const promptEvent = deferredPrompt
  deferredPrompt = null
  await promptEvent.prompt()
  const choice = await promptEvent.userChoice
  return choice.outcome === 'accepted'
}
