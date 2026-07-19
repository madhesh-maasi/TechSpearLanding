import { useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'

// Premium CTA: magnetic pull, cursor-anchored ripple, sheen sweep + glow
// (sheen/glow/gradient live in the .hero-btn-* classes in index.css).
function MagneticButton({ children, to, variant = 'primary' }) {
  const ref = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(el, { x: x * 0.22, y: y * 0.22, duration: 0.5, ease: 'power2.out' })
  }, [])

  const handleMouseLeave = useCallback(() => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' })
  }, [])

  const handleMouseEnter = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ripple = document.createElement('span')
    ripple.className = 'hero-btn-ripple'
    ripple.style.left = `${e.clientX - rect.left}px`
    ripple.style.top = `${e.clientY - rect.top}px`
    el.appendChild(ripple)
    gsap.fromTo(ripple,
      { scale: 0, opacity: 0.35 },
      { scale: 3.2, opacity: 0, duration: 0.9, ease: 'power2.out', onComplete: () => ripple.remove() })
  }, [])

  return (
    <Link
      ref={ref}
      to={to}
      className={variant === 'primary' ? 'btn-primary hero-btn hero-btn-primary' : 'btn-ghost hero-btn hero-btn-ghost'}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="hero-btn-content">{children}</span>
    </Link>
  )
}

export default function HeroButtons() {
  return (
    <div className="hero-buttons">
      <MagneticButton to="/contact">Get Started</MagneticButton>
      <MagneticButton to="/services" variant="ghost">Explore Services</MagneticButton>
    </div>
  )
}
