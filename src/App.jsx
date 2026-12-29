import { useEffect, useRef } from 'react'
import { Booking, Header, Hero } from './components/Hero'
import { installRouter } from './router'
import {
  About,
  Contact,
  Cta,
  Faq,
  FloatingActions,
  Footer,
  Services,
  Testimonials,
  Ticker,
  Transformations,
  Videos,
} from './components/Sections'

function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      raf = 0
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scroll-progress" ref={bar} aria-hidden />
}

export default function App() {
  useEffect(() => installRouter(), [])

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Booking />
        <Ticker />
        <About />
        <Transformations />
        <Services />
        <Testimonials />
        <Videos />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
