import { useEffect, useRef, useState, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

/* Fades and lifts its children into view the first time they scroll on screen. */
export function Reveal({ as: Tag = 'div', delay = 0, variant = 'up', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${shown ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function SectionHead({ eyebrow, title, text, light = false, align = 'center' }) {
  return (
    <div className={`section-head ${light ? 'on-dark' : ''} align-${align}`}>
      {eyebrow && (
        <Reveal as="span" className="eyebrow">
          <span className="eyebrow-dot" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" delay={80} className="section-title">
        {title}
      </Reveal>
      {text && (
        <Reveal as="p" delay={160} className="section-text">
          {text}
        </Reveal>
      )}
    </div>
  )
}

/* Lucide no longer ships brand marks, so these are minimal inline SVGs. */
export function BrandIcon({ name, size = 18 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true }
  switch (name) {
    case 'facebook':
      return (
        <svg {...p}>
          <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...p}>
          <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.4-3.8.4-3.8s0-2.6-.4-3.8zM10 15V9l5.2 3L10 15z" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg {...p}>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
        </svg>
      )
    default:
      return null
  }
}

/* Full-screen image viewer with keyboard and swipe support. */
export function Lightbox({ images, index, onClose, onIndex }) {
  const open = index !== null
  const next = useCallback(() => onIndex((index + 1) % images.length), [index, images.length, onIndex])
  const prev = useCallback(() => onIndex((index - 1 + images.length) % images.length), [index, images.length, onIndex])
  const touchX = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, next, prev, onClose])

  if (!open) return null
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touchX.current ?? 0)
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
      }}
    >
      <button className="lb-btn lb-close" aria-label="Close" onClick={onClose}>
        <X size={22} />
      </button>
      <button className="lb-btn lb-prev" aria-label="Previous image" onClick={(e) => (e.stopPropagation(), prev())}>
        <ChevronLeft size={24} />
      </button>
      <img key={index} src={images[index]} alt="" className="lb-img" onClick={(e) => e.stopPropagation()} />
      <button className="lb-btn lb-next" aria-label="Next image" onClick={(e) => (e.stopPropagation(), next())}>
        <ChevronRight size={24} />
      </button>
      <span className="lb-count">
        {index + 1} / {images.length}
      </span>
    </div>
  )
}

