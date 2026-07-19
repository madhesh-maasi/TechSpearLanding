import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ThemeProvider } from './context/ThemeContext'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Technologies from './pages/Technologies'
import Careers from './pages/Careers'
import Contact from './pages/Contact'

gsap.registerPlugin(ScrollTrigger)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function PageTransition({ children }) {
  const ref = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y: 20, filter: 'blur(6px)' }, {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.8, ease: 'power3.out',
      })
    }, el)

    return () => ctx.revert()
  }, [location])

  return <div ref={ref}>{children}</div>
}

export default function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Nav />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Service />} />
            <Route path="/technologies" element={<Technologies />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={
              <div style={{ paddingTop: 'calc(var(--nav-height) + 120px)', textAlign: 'center' }}>
                <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: 16, background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>404</h1>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Page not found</p>
                <a href="/" className="btn-primary">Back Home</a>
              </div>
            } />
          </Routes>
        </PageTransition>
      </div>
      <Footer />
    </ThemeProvider>
  )
}
