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

export function scrollToSection(id, behavior = 'smooth') {
  // On desktop the booking form sits inside the hero, so show the whole hero instead of
  // scrolling the headline under the header.
  const formInHero = id === 'form' && window.matchMedia('(min-width: 1024px)').matches
  if (id === 'home' || formInHero) return window.scrollTo({ top: 0, behavior })
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior, block: 'start' })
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
