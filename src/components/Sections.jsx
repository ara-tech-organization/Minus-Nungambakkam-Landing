import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  AudioWaveform,
  Award,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Droplets,
  Expand,
  Gem,
  HeartHandshake,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Play,
  Plus,
  Quote,
  Radio,
  Ruler,
  ScanFace,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  ThermometerSnowflake,
  Zap,
} from 'lucide-react'
import {
  AMBIENCE,
  CONTACT,
  FAQS,
  NAV,
  SOCIAL,
  TESTIMONIALS,
  TRANSFORMATIONS,
  TREATMENTS,
  VALUES,
  VIDEOS,
} from '../data'
import { asset, to } from '../router'
import { BrandIcon, Lightbox, Reveal, SectionHead } from './ui'
import { useAutoAdvance } from '../hooks'

const ICONS = {
  Award,
  HeartHandshake,
  SlidersHorizontal,
  Droplets,
  ScanFace,
  Ruler,
  Sparkles,
  Activity,
  Radio,
  AudioWaveform,
  Zap,
  ThermometerSnowflake,
  Snowflake,
  Gem,
}

function BookButton({ variant = 'primary', className = '' }) {
  return (
    <a href={to('form')} className={`btn btn-${variant} ${className}`}>
      Book Your Consultation <ArrowRight size={18} />
    </a>
  )
}

/* ---------- Treatments ticker ---------- */
export function Ticker() {
  const items = [...TREATMENTS.map((t) => t.title), 'Inch Loss', 'Tummy Reduction', 'Body Sculpting']
  const row = (
    <div className="ticker-row" aria-hidden>
      {items.map((t) => (
        <span key={t}>
          {t}
          <i className="ticker-sep" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="ticker">
      <div className="ticker-track">
        {row}
        {row}
      </div>
    </div>
  )
}

/* ---------- About ---------- */
export function About() {
  const [lb, setLb] = useState(null)
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-copy">
            <SectionHead
              align="left"
              eyebrow="MINUS Clinic Velachery"
              title={
                <>
                  Welcome to MINUS Slimming Clinic <span className="muted">– Where Innovation Meets Wellness</span>
                </>
              }
              text="At MINUS, we redefine body transformation by combining cutting-edge technology with personalized care. With a team of certified professionals and state-of-the-art equipment, we ensure each treatment is tailored to meet your unique needs."
            />
            <Reveal delay={200}>
              <BookButton />
            </Reveal>
          </div>

          <div className="values">
            {VALUES.map((v, i) => {
              const Icon = ICONS[v.icon]
              return (
                <Reveal key={v.title} delay={i * 120} variant="right" className="value-card">
                  <span className="value-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.text}</p>
                  </div>
                  <span className="value-num">0{i + 1}</span>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="ambience">
          {AMBIENCE.map((src, i) => (
            <Reveal key={src} delay={i * 100} variant="zoom" className={`amb amb-${i + 1}`}>
              <button onClick={() => setLb(i)} aria-label={`View clinic ambience photo ${i + 1}`}>
                <img src={src} alt={i === 0 ? 'MINUS Slimming Clinic Velachery storefront' : 'Inside MINUS Slimming Clinic Velachery'} loading="lazy" />
                <span className="amb-overlay">
                  <Expand size={20} />
                </span>
              </button>
            </Reveal>
          ))}
          <Reveal delay={200} className="amb-label">
            <span>Our Clinic</span>
            <strong>A calm, modern space designed around your comfort.</strong>
          </Reveal>
        </div>
      </div>
      <Lightbox images={AMBIENCE} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  )
}

/* ---------- Transformations ---------- */
/* Continuous, seamless auto-scroller: pauses on hover, can be dragged, arrows jump one card. */
function useAutoScroller(trackRef, setRef, paused, speed = 45) {
  const state = useRef({ pos: 0, jump: null, drag: null, hover: false, visible: true, moved: false })

  useEffect(() => {
    const track = trackRef.current
    const s = state.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => (s.visible = e.isIntersecting))
    io.observe(track)

    let raf
    let last = performance.now()
    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000
      last = now
      const setW = setRef.current?.offsetWidth || 1
      if (s.jump) {
        const p = Math.min((now - s.jump.t0) / 600, 1)
        const ease = 1 - Math.pow(1 - p, 3)
        s.pos = s.jump.from + (s.jump.to - s.jump.from) * ease
        if (p === 1) s.jump = null
      } else if (!s.drag && !s.hover && !paused.current && s.visible && !reduce) {
        s.pos += speed * dt
      }
      // keep pos inside the middle copy so both directions loop seamlessly
      if (!s.jump) s.pos = ((s.pos % setW) + setW) % setW
      track.style.transform = `translate3d(${-(s.pos + setW)}px,0,0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [trackRef, setRef, paused, speed])

  const s = state.current
  const step = (dir) => {
    const card = setRef.current?.querySelector('.ba-card')
    if (!card) return
    const by = card.offsetWidth + 24
    s.jump = { from: s.pos, to: s.pos + dir * by, t0: performance.now() }
  }
  const handlers = {
    onMouseEnter: () => (s.hover = true),
    onMouseLeave: () => ((s.hover = false), (s.drag = null)),
    onPointerDown: (e) => {
      s.drag = { x: e.clientX, pos: s.pos }
      s.moved = false
    },
    onPointerMove: (e) => {
      if (!s.drag) return
      const dx = e.clientX - s.drag.x
      if (Math.abs(dx) > 5) s.moved = true
      s.pos = s.drag.pos - dx
    },
    onPointerUp: () => (s.drag = null),
    onPointerCancel: () => (s.drag = null),
    onClickCapture: (e) => {
      if (s.moved) {
        e.preventDefault()
        e.stopPropagation()
        s.moved = false
      }
    },
  }
  return { step, handlers }
}

export function Transformations() {
  const track = useRef(null)
  const firstSet = useRef(null)
  const paused = useRef(false)
  const [lb, setLbState] = useState(null)
  const setLb = (v) => {
    paused.current = v !== null
    setLbState(v)
  }
  const { step, handlers } = useAutoScroller(track, firstSet, paused)
  const scroll = step

  const renderSet = (copy) => (
    <div className="ba-set" ref={copy === 1 ? firstSet : undefined} aria-hidden={copy !== 1} key={copy}>
      {TRANSFORMATIONS.map((src, i) => (
        <div key={src} className="ba-card">
          <button
            onClick={() => setLb(i)}
            tabIndex={copy === 1 ? 0 : -1}
            aria-label={`View transformation ${i + 1}`}
          >
            <img src={src} alt={`Client before and after transformation ${i + 1}`} draggable={false} />
            <span className="ba-zoom">
              <Expand size={18} />
            </span>
          </button>
        </div>
      ))}
    </div>
  )

  return (
    <section id="transformation" className="section section-dark">
      <div className="container">
        <div className="head-row">
          <SectionHead
            light
            align="left"
            eyebrow="Transformations"
            title="Real Transformations, Real People"
            text="Check out the journeys of real clients who trusted us with their transformation."
          />
          <Reveal delay={200} className="carousel-nav">
            <button aria-label="Previous" onClick={() => scroll(-1)}>
              <ChevronLeft size={20} />
            </button>
            <button aria-label="Next" onClick={() => scroll(1)}>
              <ChevronRight size={20} />
            </button>
          </Reveal>
        </div>
      </div>

      <Reveal className="ba-viewport" {...handlers}>
        <div className="ba-track" ref={track}>
          {[0, 1, 2].map(renderSet)}
        </div>
      </Reveal>

      <div className="container center">
        <Reveal>
          <BookButton variant="light" />
        </Reveal>
      </div>
      <Lightbox images={TRANSFORMATIONS} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </section>
  )
}

/* ---------- Services ---------- */
export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHead eyebrow="Areas of Specialty" title="Explore Our Weight Loss Clinic Treatment Options" />
        <div className="services-grid">
          {TREATMENTS.map((t, i) => {
            const Icon = ICONS[t.icon]
            return (
              <Reveal key={t.title} delay={(i % 3) * 120} className="service-card">
                <div className="service-media">
                  <img src={t.img} alt={t.title} loading="lazy" />
                  <span className="service-index">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="service-body">
                  <span className="service-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <a href={to('form')} className="service-link">
                    Book a session <ArrowUpRight size={16} />
                  </a>
                </div>
              </Reveal>
            )
          })}
          <Reveal delay={240} className="service-card service-cta">
            <span className="service-cta-icon">
              <CircleHelp size={26} strokeWidth={1.7} />
            </span>
            <h3>Not sure which treatment suits you?</h3>
            <p>
              Our Velachery team studies your body composition first, then recommends the right combination for you.
            </p>
            <BookButton variant="light" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Testimonials ---------- */
function Stars() {
  return (
    <span className="stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  )
}

/* Phone layout: swipeable review cards with dots */
function MobileReviewCard({ t, onToggle }) {
  const [more, setMore] = useState(false)
  return (
    <article className="ts-card">
      <div className="ts-top">
        <Stars />
        <Quote size={28} strokeWidth={1.4} className="ts-quote" />
      </div>
      <p className={`ts-text ${more ? '' : 'is-clamped'}`}>{t.text}</p>
      <button className="link-btn" onClick={() => (setMore(!more), onToggle?.(!more))}>
        {more ? 'Show less' : 'Read more'}
      </button>
      <div className="ts-author">
        <img src={t.img} alt="" loading="lazy" />
        <div>
          <strong>{t.name}</strong>
          <span>Client Review</span>
        </div>
      </div>
    </article>
  )
}

function MobileReviews() {
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  const expanded = useRef(0) // pause while someone is reading an expanded review
  const reading = useRef(false)
  useAutoAdvance(track, { interval: 3000, stopRef: reading })
  const onToggle = (open) => {
    expanded.current += open ? 1 : -1
    reading.current = expanded.current > 0
  }

  const onScroll = () => {
    const el = track.current
    const card = el.firstElementChild
    if (!card) return
    const step = card.offsetWidth + 12
    setIndex(Math.min(TESTIMONIALS.length - 1, Math.round(el.scrollLeft / step)))
  }
  const goTo = (i) => {
    const el = track.current
    const card = el.children[i]
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: 'smooth' })
  }

  return (
    <div className="ts-wrap">
      <div className="ts-track" ref={track} onScroll={onScroll}>
        {TESTIMONIALS.map((t) => (
          <MobileReviewCard key={t.name} t={t} onToggle={onToggle} />
        ))}
      </div>
      <div className="ts-nav">
        <div className="ts-dots">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.name}
              aria-label={`Show review by ${t.name}`}
              className={i === index ? 'is-active' : ''}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <span className="ts-count">
          {String(index + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}

export function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = TESTIMONIALS.length
  const t = TESTIMONIALS[active]

  useEffect(() => {
    if (paused) return
    const id = setTimeout(() => setActive((v) => (v + 1) % n), 8000)
    return () => clearTimeout(id)
  }, [active, paused, n])

  return (
    <section id="testimonials" className="section section-soft">
      <div className="container">
        <SectionHead eyebrow="Testimonials" title="Look What Our Clients Are Saying" text="Real voices. Real stories. Real change." />

        <div className="t-layout" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Reveal variant="zoom" className="t-feature">
            <div className="t-feature-bg" aria-hidden>
              <span className="orb orb-1" />
            </div>
            <Quote className="t-feature-quote" size={64} strokeWidth={1.2} />
            <div className="t-feature-top">
              <Stars />
              <span className="t-count">
                {String(active + 1).padStart(2, '0')} <i>/ {String(n).padStart(2, '0')}</i>
              </span>
            </div>
            <blockquote key={active} className="t-feature-text">
              {t.text}
            </blockquote>
            <div className="t-feature-foot">
              <div key={active} className="t-author on-dark">
                <img src={t.img} alt="" />
                <div>
                  <strong>{t.name}</strong>
                  <span>Client Review</span>
                </div>
              </div>
              <div className="carousel-nav">
                <button aria-label="Previous review" onClick={() => setActive((active - 1 + n) % n)}>
                  <ChevronLeft size={20} />
                </button>
                <button aria-label="Next review" onClick={() => setActive((active + 1) % n)}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="t-list" role="tablist" aria-label="Client reviews">
            {TESTIMONIALS.map((item, i) => (
              <Reveal key={item.name} delay={i * 90} variant="right">
                <button
                  role="tab"
                  aria-selected={i === active}
                  className={`t-tab ${i === active ? 'is-active' : ''} ${paused ? 'is-paused' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <img src={item.img} alt="" loading="lazy" />
                  <span className="t-tab-body">
                    <strong>{item.name}</strong>
                    <span>{item.text}</span>
                  </span>
                  <ChevronRight size={18} className="t-tab-arrow" />
                  <i className="t-tab-progress" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="ts-reveal">
          <MobileReviews />
        </Reveal>

        <Reveal className="center">
          <BookButton />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Video reviews (YouTube Shorts) ---------- */
function VideoCard({ id, i, onPlay }) {
  const [play, setPlay] = useState(false)
  return (
    <Reveal delay={i * 110} className="video-card">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={`MINUS client video ${i + 1}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button onClick={() => (setPlay(true), onPlay?.())} aria-label={`Play client video ${i + 1}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="video-play">
            <Play size={26} fill="currentColor" strokeWidth={0} />
          </span>
          <span className="video-label">Client Story 0{i + 1}</span>
        </button>
      )}
    </Reveal>
  )
}

export function Videos() {
  const track = useRef(null)
  const playing = useRef(false) // stop auto-scrolling once a video is playing
  useAutoAdvance(track, { interval: 3000, stopRef: playing })
  return (
    <section id="review" className="section section-dark">
      <div className="container">
        <SectionHead
          light
          eyebrow="Video Reviews"
          title="Hear It From Our Clients"
          text="Watch real MINUS clients share their slimming journey."
        />
        <div className="video-grid" ref={track}>
          {VIDEOS.map((id, i) => (
            <VideoCard key={id} id={id} i={i} onPlay={() => (playing.current = true)} />
          ))}
        </div>
        <Reveal className="center">
          <a className="btn btn-ghost-light" href={SOCIAL.youtube} target="_blank" rel="noreferrer">
            <BrandIcon name="youtube" /> More on our YouTube channel
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faqs" className="section">
      <div className="container faq-grid">
        <div className="faq-side">
          <SectionHead
            align="left"
            eyebrow="Got a question?"
            title="Frequently Asked Questions"
            text="Everything you need to know before your first visit. Still unsure? Talk to us directly."
          />
          <Reveal delay={200} className="faq-contact">
            <a href={CONTACT.phoneHref} className="btn btn-primary">
              <Phone size={18} /> Call Us
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn btn-outline">
              <BrandIcon name="whatsapp" /> WhatsApp
            </a>
          </Reveal>
        </div>

        <div className="faq-list">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} delay={Math.min(i, 5) * 60} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button className="faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-icon">
                    <Plus size={18} />
                  </span>
                </button>
                <div className="faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Closing CTA ---------- */
export function Cta() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <Reveal variant="zoom" className="cta">
          <div className="cta-bg" aria-hidden>
            <span className="orb orb-1" />
            <span className="orb orb-2" />
          </div>
          <img src={asset('images/logo.png')} alt="" className="cta-logo" />
          <h2>
            Ready to slim down and feel amazing? <br />
            <span className="accent-text">Let’s start today.</span>
          </h2>
          <div className="cta-actions">
            <BookButton variant="light" />
            <a href={CONTACT.phoneHref} className="btn btn-ghost-light">
              <Phone size={18} /> {CONTACT.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */
export function Contact() {
  const cards = [
    { icon: Phone, title: 'Phone Number', value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
    { icon: MapPin, title: 'Our Office', value: CONTACT.address, href: CONTACT.mapLink, external: true },
    { icon: Mail, title: 'Email Us', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  ]
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead eyebrow="Contact Us" title="Visit MINUS in Velachery" />
        <div className="contact-grid">
          <div className="contact-cards">
            {cards.map(({ icon: Icon, ...c }, i) => (
              <Reveal key={c.title} delay={i * 110} variant="right">
                <a
                  className="contact-card"
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="contact-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span>
                    <small>{c.title}</small>
                    <strong>{c.value}</strong>
                  </span>
                  <ArrowUpRight size={18} className="contact-arrow" />
                </a>
              </Reveal>
            ))}
            <Reveal delay={340} className="social-block">
              <small>Social Links</small>
              <div className="socials">
                <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                  <BrandIcon name="facebook" />
                </a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <BrandIcon name="whatsapp" />
                </a>
                <a href={SOCIAL.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                  <BrandIcon name="youtube" />
                </a>
                <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <BrandIcon name="instagram" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={150} className="map-card">
            <iframe title="MINUS Slimming Clinic location" src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={CONTACT.mapLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm map-btn">
              <Navigation size={16} /> Get Directions
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img src={asset('images/logo.png')} alt="MINUS Slimming Clinic" className="footer-logo" />
          <p>India’s first next-gen AI slimming clinic — personalised, non-invasive body transformation in Velachery, Chennai.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={to(n.id)}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Treatments</h4>
          <ul>
            {TREATMENTS.map((t) => (
              <li key={t.title}>
                <a href={to('services')}>{t.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={16} /> <span>{CONTACT.address}</span>
            </li>
            <li>
              <Phone size={16} /> <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} /> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} MINUS Slimming Clinic, Velachery. All rights reserved.</span>
        <div className="socials small">
          <a href={SOCIAL.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            <BrandIcon name="facebook" size={16} />
          </a>
          <a href={SOCIAL.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
            <BrandIcon name="youtube" size={16} />
          </a>
          <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <BrandIcon name="instagram" size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

/* ---------- Floating call / WhatsApp ---------- */
export function FloatingActions() {
  return (
    <div className="floating">
      <a href={CONTACT.phoneHref} className="fab fab-call" aria-label="Call MINUS">
        <Phone size={22} />
      </a>
      <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="fab fab-wa" aria-label="Chat on WhatsApp">
        <BrandIcon name="whatsapp" size={26} />
      </a>
      <a href={to('form')} className="mobile-book">
        Book Your Consultation <ArrowRight size={18} />
      </a>
    </div>
  )
}
