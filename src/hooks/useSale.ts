import { useSyncExternalStore } from 'react'
import { SALE_DEADLINE_MS, isSaleActive } from '../data/sale'

let active = isSaleActive()
let remainingMs = Math.max(0, SALE_DEADLINE_MS - Date.now())

const activeListeners = new Set<() => void>()
const tickListeners = new Set<() => void>()
let intervalId: number | undefined

function notify(listeners: Set<() => void>) {
  listeners.forEach((listener) => listener())
}

function stop() {
  if (intervalId === undefined) return
  window.clearInterval(intervalId)
  intervalId = undefined
}

function tick() {
  const nextActive = isSaleActive()
  const nextRemaining = Math.max(0, SALE_DEADLINE_MS - Date.now())
  const activeChanged = nextActive !== active
  active = nextActive
  remainingMs = nextRemaining
  notify(tickListeners)
  if (activeChanged) notify(activeListeners)
  if (!nextActive) stop()
}

function ensureTicking() {
  if (!active || intervalId !== undefined) return
  intervalId = window.setInterval(tick, 1000)
}

function subscribeActive(listener: () => void) {
  activeListeners.add(listener)
  ensureTicking()
  return () => {
    activeListeners.delete(listener)
    if (activeListeners.size === 0 && tickListeners.size === 0) stop()
  }
}

function subscribeTick(listener: () => void) {
  tickListeners.add(listener)
  ensureTicking()
  return () => {
    tickListeners.delete(listener)
    if (activeListeners.size === 0 && tickListeners.size === 0) stop()
  }
}

function getActive() {
  return active
}

function getRemaining() {
  return remainingMs
}

/** True only before the promo deadline. Does not re-render every second. */
export function useSaleActive() {
  return useSyncExternalStore(subscribeActive, getActive, getActive)
}

/** Milliseconds until the deadline. Updates once a second while the sale is on. */
export function useSaleRemaining() {
  return useSyncExternalStore(subscribeTick, getRemaining, getRemaining)
}
