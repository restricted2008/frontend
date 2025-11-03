// Script to unregister all service workers
// Run this in browser console to clear cached service workers

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (let registration of registrations) {
      registration.unregister().then((success) => {
        if (success) {
          console.log('Service Worker unregistered successfully')
        }
      })
    }
  })
  
  // Clear all caches
  caches.keys().then((names) => {
    for (let name of names) {
      caches.delete(name).then(() => {
        console.log('Cache deleted:', name)
      })
    }
  })
  
  console.log('All service workers and caches cleared. Please refresh the page.')
}

