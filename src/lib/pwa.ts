export function registerMealMateWorker() {
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Installability still works on the next visit if registration fails once.
    })
  })
}
