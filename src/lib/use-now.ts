import { useSyncExternalStore } from 'react'

let openedAt: number | undefined

const subscribe = () => () => {}
const readClock = () => (openedAt ??= Date.now())

/**
 * The current time, for content that changes by itself (upcoming events,
 * totals, the seasonal banner). This is a static site, so the published HTML
 * carries the build time: React hydrates with that same value, then switches
 * to the visitor's clock.
 */
export function useNow(builtAt: number): number {
  return useSyncExternalStore(subscribe, readClock, () => builtAt)
}
