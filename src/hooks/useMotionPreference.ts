import { useSyncExternalStore } from 'react'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribe(update: () => void) {
  query.addEventListener('change', update)
  return () => query.removeEventListener('change', update)
}
export function useMotionPreference() {
  return useSyncExternalStore(subscribe, () => query.matches)
}
