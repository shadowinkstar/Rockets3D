const ROCKETS_CACHE_PREFIX = 'rockets3d-'

async function clearRocketCaches() {
  if (!('caches' in window)) return

  const keys = await caches.keys()
  await Promise.all(
    keys
      .filter((key) => key.startsWith(ROCKETS_CACHE_PREFIX))
      .map((key) => caches.delete(key)),
  )
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) =>
        Promise.all(registrations.map((registration) => registration.unregister())),
      )
      .then(clearRocketCaches)
      .catch(() => {
        // The app should keep loading even if the browser blocks cache cleanup.
      })
  })
}
