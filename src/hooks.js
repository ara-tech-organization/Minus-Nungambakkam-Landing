import { useEffect } from 'react'

/*
 * Auto-advances a horizontal scroll-snap row (phone carousels).
 * Only runs while the row actually overflows and is on screen; pauses on touch/hover,
 * resumes a few seconds after the user lets go, and stops for good when `stopRef.current` is true.
 */
export function useAutoAdvance(trackRef, { interval = 4000, resumeAfter = 5000, stopRef } = {}) {
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let visible = false
    let holdUntil = 0
    const hold = () => (holdUntil = Date.now() + resumeAfter)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 })
    io.observe(el)

    const tick = () => {
      if (!visible || Date.now() < holdUntil || stopRef?.current) return
      if (el.scrollWidth - el.clientWidth < 4) return // not a carousel at this width
      const cards = [...el.children]
      const start = el.getBoundingClientRect().left + (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0)
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      const next = cards.find((c) => c.getBoundingClientRect().left > start + 8)
      if (atEnd || !next) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: next.getBoundingClientRect().left - start, behavior: 'smooth' })
    }
    const id = setInterval(tick, interval)

    const events = ['pointerdown', 'touchstart', 'wheel', 'mouseenter', 'focusin']
    events.forEach((ev) => el.addEventListener(ev, hold, { passive: true }))
    const onLeave = () => (holdUntil = Date.now() + 1500)
    el.addEventListener('mouseleave', onLeave)

    return () => {
      clearInterval(id)
      io.disconnect()
      events.forEach((ev) => el.removeEventListener(ev, hold))
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [trackRef, interval, resumeAfter, stopRef])
}
