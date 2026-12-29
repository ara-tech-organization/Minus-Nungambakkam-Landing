import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ClipboardList,
  MapPin,
  PhoneCall,
  Sparkles,
  ChevronRight,
  CircleCheck,
  Menu,
  Phone,
  ShieldCheck,
  LoaderCircle,
  User,
  Smartphone,
  ListChecks,
  X,
} from 'lucide-react'
import { asset, to } from '../router'
import { CONTACT, ENQUIRY, FORM_SERVICES, HERO_SLIDES, NAV } from '../data'
import { BrandIcon, Reveal, SectionHead } from './ui'
import { Dropdown } from './Dropdown'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <div className="container header-row">
        <a href={to('home')} className="logo" aria-label="MINUS Slimming Clinic home">
          <img src={asset('images/logo.png')} alt="MINUS Slimming Clinic" />
        </a>

        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={to(n.id)} className={active === n.id ? 'is-active' : ''}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={CONTACT.phoneHref} className="header-phone">
            <Phone size={16} />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <a href={to('form')} className="btn btn-light btn-sm">
            Book Your Consultation
          </a>
          <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>

    {/* Kept outside <header>: its backdrop-filter would trap this fixed panel inside the header box */}
    <div
      className={`mobile-menu ${open ? 'is-open' : ''} ${scrolled ? 'is-scrolled' : ''}`}
      aria-hidden={!open}
      onClick={() => setOpen(false)}
    >
        <nav aria-label="Mobile">
          {NAV.map((n, i) => (
            <a key={n.id} href={to(n.id)} style={{ '--i': i }}>
              {n.label}
              <ArrowRight size={18} />
            </a>
          ))}
        </nav>
        <a href={to('form')} className="btn btn-light btn-block">
          Book Your Consultation
        </a>
        <a href={CONTACT.phoneHref} className="mobile-phone">
          <Phone size={16} /> {CONTACT.phoneDisplay}
        </a>
    </div>
    </>
  )
}

function HeroSlider() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = HERO_SLIDES.length

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setI((v) => (v + 1) % n), 5500)
    return () => clearTimeout(t)
  }, [i, paused, n])

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {HERO_SLIDES.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={idx === 0 ? "India's first next-gen AI slimming clinic" : ''}
          className={`hero-slide ${idx === i ? 'is-active' : ''}`}
          loading={idx === 0 ? 'eager' : 'lazy'}
          fetchPriority={idx === 0 ? 'high' : undefined}
        />
      ))}

      <div className="slider-ui">
        <div className="slider-dots">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Show slide ${idx + 1}`}
              className={`dot ${idx === i ? 'is-active' : ''} ${paused ? 'is-paused' : ''}`}
              onClick={() => setI(idx)}
            >
              <span />
            </button>
          ))}
        </div>
        <div className="slider-arrows">
          <button aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}>
            <ChevronLeft size={18} />
          </button>
          <button aria-label="Next slide" onClick={() => setI((i + 1) % n)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

function LeadForm() {
  const [values, setValues] = useState({ name: '', mobile: '', service: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [trap, setTrap] = useState('') // honeypot: real visitors never fill this in
  const [flash, setFlash] = useState(false)
  const nameRef = useRef(null)

  // "Book Your Consultation" anywhere: highlight the form and put the cursor in Name
  useEffect(() => {
    let t1, t2
    const onReached = () => {
      clearTimeout(t1)
      clearTimeout(t2)
      setFlash(false)
      t1 = setTimeout(() => {
        setFlash(true)
        // Desktop only: on phones focusing would pop up the keyboard
        if (window.matchMedia('(pointer: fine)').matches) nameRef.current?.focus({ preventScroll: true })
        t2 = setTimeout(() => setFlash(false), 1800)
      }, 30)
    }
    window.addEventListener('form:reached', onReached)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('form:reached', onReached)
    }
  }, [])

  const set = (k) => (e) => {
    setValues({ ...values, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    const err = {}
    if (!values.name.trim()) err.name = 'Please enter your first name'
    const digits = values.mobile.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
    if (!/^[6-9]\d{9}$/.test(digits)) err.mobile = 'Enter a valid 10-digit mobile number'
    if (!values.service) err.service = 'Please choose a service'
    setErrors(err)
    setSendError('')
    if (Object.keys(err).length) return
    if (trap) return setSent(true) // bot: pretend success, send nothing

    setSending(true)
    try {
      // Same JSON fields the other MINUS Velachery pages send; email.php mails them to velachery@minusclinic.com.
      const res = await fetch(ENQUIRY.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: 'Not provided', // email.php rejects an empty email; this form doesn't ask for one
          phone: `+91 ${digits}`,
          message: `Service: ${values.service}`,
          source: ENQUIRY.source,
        }),
      })
      const text = await res.text()
      if (!res.ok) throw new Error(String(res.status)) // 400 bad JSON, 422 missing field
      try {
        const data = JSON.parse(text)
        if (data && (data.success === false || data.status === 'error')) throw new Error('rejected')
      } catch (parseErr) {
        if (parseErr.message === 'rejected') throw parseErr
      }
      setSent(true)
    } catch (error) {
      console.error('Enquiry failed:', error)
      setSendError(
        error.message === '429'
          ? 'Too many tries. Please wait a few minutes, or call us.'
          : 'Sorry, we could not send your details. Please try again, or call us.',
      )
    } finally {
      setSending(false)
    }
  }

  const waText = encodeURIComponent(
    `Hi MINUS Velachery, I'd like to book a consultation.\nName: ${values.name}\nMobile: ${values.mobile}\nService: ${values.service}`,
  )

  return (
    <div className={`form-card${flash ? ' form-flash' : ''}`} id="form">
      <div className="form-glow" aria-hidden />
      {sent ? (
        <div className="form-success">
          <div className="success-icon">
            <CircleCheck size={40} strokeWidth={1.6} />
          </div>
          <h3>Thank you, {values.name.split(' ')[0]}.</h3>
          <p>
            Your request for <strong>{values.service}</strong> has been received. Our team will call you shortly on{' '}
            {values.mobile}.
          </p>
          <a className="btn btn-primary btn-block" href={`${CONTACT.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer">
            <BrandIcon name="whatsapp" /> Continue on WhatsApp
          </a>
          <button className="link-btn" onClick={() => (setSent(false), setTrap(''), setValues({ name: '', mobile: '', service: '' }))}>
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <h2 className="form-title">Start Your Transformation</h2>
          <p className="form-sub">Share your details and our slimming expert will get in touch.</p>

          <label className={`field ${errors.name ? 'has-error' : ''}`}>
            <span className="field-label">First Name</span>
            <span className="field-box">
              <User size={18} />
              <input ref={nameRef} value={values.name} onChange={set('name')} placeholder="Your first name" autoComplete="given-name" />
            </span>
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>

          <label className={`field ${errors.mobile ? 'has-error' : ''}`}>
            <span className="field-label">Mobile Number</span>
            <span className="field-box">
              <Smartphone size={18} />
              <span className="prefix">+91</span>
              <input
                value={values.mobile}
                onChange={set('mobile')}
                placeholder="98765 43210"
                inputMode="tel"
                autoComplete="tel-national"
                maxLength={14}
              />
            </span>
            {errors.mobile && <span className="field-error">{errors.mobile}</span>}
          </label>

          <Dropdown
            label="Services"
            icon={ListChecks}
            options={FORM_SERVICES}
            value={values.service}
            onChange={(service) => set('service')({ target: { value: service } })}
            placeholder="Select a service"
            error={errors.service}
          />

          <input
            className="form-trap"
            name="company"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={sending} aria-busy={sending}>
            {sending ? (
              <>
                <LoaderCircle size={18} className="spin" /> Sending...
              </>
            ) : (
              <>
                Submit <ArrowRight size={18} />
              </>
            )}
          </button>
          {sendError && (
            <p className="form-send-error" role="alert">
              {sendError}{' '}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </p>
          )}
          <p className="form-note">
            <ShieldCheck size={14} /> Your details are safe with us. No spam.
          </p>
        </form>
      )}
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden>
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="hero-main">
          <span className="eyebrow on-dark hero-in" style={{ '--d': '100ms' }}>
            <span className="eyebrow-dot" />
            Slimming Clinic in Velachery, Chennai
          </span>
          <h1 className="hero-title hero-in" style={{ '--d': '200ms' }}>
            Where Innovation <br />
            Meets <span className="accent-text">Wellness</span>
            <span className="red-dot">.</span>
          </h1>
          <p className="hero-text hero-in" style={{ '--d': '300ms' }}>
            At MINUS, we redefine body transformation by combining cutting-edge technology with personalized care.
          </p>
          <div className="hero-actions hero-in" style={{ '--d': '380ms' }}>
            <a href={to('form')} className="btn btn-light btn-lg">
              Book Your Consultation <ArrowRight size={18} />
            </a>
            <a href={CONTACT.phoneHref} className="btn btn-ghost-light btn-lg">
              <Phone size={18} /> {CONTACT.phoneDisplay}
            </a>
          </div>
          <ul className="hero-points hero-in" style={{ '--d': '460ms' }}>
            {HERO_POINTS.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={16} /> {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-slider-wrap hero-in" style={{ '--d': '420ms' }}>
          <HeroSlider />
        </div>
      </div>
    </section>
  )
}

const HERO_POINTS = [
  { icon: Sparkles, label: 'Non-invasive treatments' },
  { icon: BadgeCheck, label: 'Certified experts' },
  { icon: ShieldCheck, label: 'Personalised plans' },
]

const BOOKING_STEPS = [
  { icon: ClipboardList, title: 'Share your details', text: 'Fill in the form with your name, mobile number and the treatment you are interested in.' },
  { icon: PhoneCall, title: 'Get a call back', text: 'Our slimming expert calls you to understand your goals and answer your questions.' },
  { icon: MapPin, title: 'Visit MINUS Velachery', text: 'Come in for your body analysis and a treatment plan built around you.' },
]

/* Consultation form, in its own section just below the hero */
export function Booking() {
  return (
    <section id="book" className="section section-soft booking">
      <div className="container booking-grid">
        <div className="booking-copy">
          <SectionHead
            align="left"
            eyebrow="MINUS Clinic Velachery"
            title={
              <>
                Book Your Consultation <span className="muted">in three simple steps</span>
              </>
            }
            text="Tell us a little about yourself and our team will help you choose the right non-invasive treatment for your body and goals."
          />
          <ol className="booking-steps">
            {BOOKING_STEPS.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={120 + i * 90} className="booking-step">
                <span className="booking-step-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={420} className="booking-contact">
            <span>Prefer to talk now?</span>
            <a href={CONTACT.phoneHref}>
              <Phone size={16} /> {CONTACT.phoneDisplay}
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
              <BrandIcon name="whatsapp" size={16} /> WhatsApp
            </a>
          </Reveal>
        </div>

        <Reveal variant="up" delay={150} className="booking-form">
          <LeadForm />
        </Reveal>
      </div>
    </section>
  )
}
