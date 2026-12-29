// Clean section URLs: /form, /about, ... instead of #form, #about.
// Links are real paths; clicks are intercepted and smooth-scroll to the section.

export const BASE = import.meta.env.BASE_URL // '/' in dev, '/Minus-Nungambakkam-Landing/' on GitHub Pages

export const SECTION_IDS = [
  'home',
  'about',
  'transformation',
  'services',
  'testimonials',
  'review',
  'faqs',
  'form',
  'contact',
]

export const to = (id) => (id === 'home' ? BASE : `${BASE}${id}`)

export const asset = (path) => `${BASE}${path.replace(/^\/+/, '')}`

export function sectionFromPath(pathname = window.location.pathname) {
  const slug = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '')
  const id = slug.replace(/\/+$/, '').split('/')[0]
  return SECTION_IDS.includes(id) ? id : id === '' ? 'home' : null
}

/* Eased smooth scroll driven by requestAnimationFrame: same feel in every
   browser, no mid-way stutter, and it can tell us when it has arrived. */
let scrollAnim = 0
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function smoothScrollTo(targetY, done) {
  cancelAnimationFrame(scrollAnim)
  const startY = window.scrollY
  const maxY = document.documentElement.scrollHeight - window.innerHeight
  const endY = Math.max(0, Math.min(targetY, maxY))
  const dist = endY - startY
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (Math.abs(dist) < 2 || reduced) {
    window.scrollTo({ top: endY, behavior: 'instant' })
    done?.()
    return
  }
  // 700ms for short hops up to 1100ms for long ones
  const duration = Math.min(1100, Math.max(700, Math.abs(dist) * 0.35))
  const t0 = performance.now()

  // The visitor scrolling by hand takes over
  const stop = () => {
    cancelAnimationFrame(scrollAnim)
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
  }
  window.addEventListener('wheel', stop, { passive: true })
  window.addEventListener('touchstart', stop, { passive: true })

  const step = (now) => {
    const t = Math.min(1, (now - t0) / duration)
    window.scrollTo({ top: startY + dist * easeInOutCubic(t), behavior: 'instant' })
    if (t < 1) scrollAnim = requestAnimationFrame(step)
    else {
      stop()
      done?.()
    }
  }
  scrollAnim = requestAnimationFrame(step)
}

export function scrollToSection(id, behavior = 'smooth') {
  const el = id === 'home' ? null : document.getElementById(id)
  if (id !== 'home' && !el) return
  const offset = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0
  const y = el ? el.getBoundingClientRect().top + window.scrollY - offset : 0
  // Let the form show it was reached (glow + focus), once the scroll has finished
  const done = id === 'form' ? () => window.dispatchEvent(new Event('form:reached')) : undefined
  if (behavior === 'smooth') smoothScrollTo(y, done)
  else {
    window.scrollTo({ top: y, behavior: 'instant' })
    done?.()
  }
}

export function navigate(id) {
  const url = to(id)
  if (window.location.pathname !== url) window.history.pushState({ id }, '', url)
  scrollToSection(id)
}

/* Installs the global link handler; returns a cleanup function. */
export function installRouter() {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = e.target.closest('a[href]')
    if (!a || a.target === '_blank') return
    const url = new URL(a.href, window.location.href)
    if (url.origin !== window.location.origin) return
    const id = sectionFromPath(url.pathname)
    if (!id) return
    e.preventDefault()
    navigate(id)
  }
  const onPop = () => {
    const id = sectionFromPath()
    if (id) scrollToSection(id)
  }
  document.addEventListener('click', onClick)
  window.addEventListener('popstate', onPop)

  // Deep link on first load (e.g. /form): wait for layout, then jump there.
  const initial = sectionFromPath()
  // Old #hash links still work and are rewritten to clean paths.
  const hash = window.location.hash.slice(1)
  const start = SECTION_IDS.includes(hash) ? hash : initial
  if (hash && SECTION_IDS.includes(hash)) window.history.replaceState({ id: hash }, '', to(hash))
  let t
  if (start && start !== 'home') {
    t = setTimeout(() => scrollToSection(start, 'auto'), 120)
  }

  return () => {
    clearTimeout(t)
    document.removeEventListener('click', onClick)
    window.removeEventListener('popstate', onPop)
  }
}
