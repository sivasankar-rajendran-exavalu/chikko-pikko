import { useState, useRef, useCallback, useEffect } from 'react'

const IDLE_MS = 5 * 60 * 1000  // 5 minutes total idle
const WARN_MS = 30 * 1000      // warn 30 s before signout

/* Shared idle auto-signout timer — same 5-min timeout / 30-s warning used
   across every role's dashboard. Call onSignOut() when the countdown hits 0. */
export function useIdleAutoSignout(onSignOut) {
  const [idleWarning, setIdleWarning] = useState(false)
  const [countdown,   setCountdown]   = useState(30)
  const idleRef       = useRef(null)
  const warnRef       = useRef(null)
  const countRef      = useRef(null)
  const warningActive = useRef(false)   // true once popup is visible — blocks activity reset

  const startIdleTimers = useCallback(() => {
    clearTimeout(idleRef.current)
    clearTimeout(warnRef.current)
    clearInterval(countRef.current)
    warningActive.current = false
    setIdleWarning(false)

    // Show warning at 4:30
    warnRef.current = setTimeout(() => {
      warningActive.current = true
      setIdleWarning(true)
      setCountdown(30)
      countRef.current = setInterval(() => {
        setCountdown(c => (c > 1 ? c - 1 : 0))
      }, 1000)
    }, IDLE_MS - WARN_MS)

    // Auto-signout at 5:00
    idleRef.current = setTimeout(() => {
      clearInterval(countRef.current)
      onSignOut()
    }, IDLE_MS)
  }, [onSignOut])

  useEffect(() => {
    function onActivity() {
      // Once the warning popup is showing, ignore all activity — only buttons control it
      if (warningActive.current) return
      startIdleTimers()
    }

    const EVENTS = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click']
    EVENTS.forEach(e => window.addEventListener(e, onActivity, { passive: true }))
    startIdleTimers()

    return () => {
      EVENTS.forEach(e => window.removeEventListener(e, onActivity))
      clearTimeout(idleRef.current)
      clearTimeout(warnRef.current)
      clearInterval(countRef.current)
    }
  }, [startIdleTimers])

  return { idleWarning, countdown, keepAlive: startIdleTimers }
}
