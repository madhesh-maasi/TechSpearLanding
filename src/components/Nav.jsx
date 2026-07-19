import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { NAV_LINKS } from '../data/siteData'
import ThemeToggle from './ThemeToggle'

gsap.registerPlugin(ScrollTrigger)

export default function Nav() {
  const location = useLocation()
  const navRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const ctx = gsap.context(() => {
      gsap.fromTo(nav, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })

      ScrollTrigger.create({
        start: 'top -80px',
        end: 'bottom 0px',
        onUpdate: (self) => {
          const progress = Math.min(self.progress * 1.5, 1)
          const blur = 8 + progress * 24
          const saturate = 100 + progress * 50
          nav.style.backdropFilter = `blur(${blur}px) saturate(${saturate}%)`
          nav.style.borderBottom = progress > 0.1 ? 'var(--nav-border-scrolled)' : '1px solid transparent'
          nav.style.boxShadow = progress > 0.3 ? 'var(--nav-shadow-scrolled)' : '0 4px 30px rgba(0,0,0,0)'
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(8px) saturate(100%)',
        borderBottom: '1px solid transparent',
        transition: 'background 0.4s ease',
      }}
    >
      <div ref={innerRef} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 24px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.03em' }}>
          <span style={{ background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tech</span>
          <span>Spear</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 8,
                    fontSize: '0.875rem',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    background: isActive ? 'var(--glass-bg-hover)' : 'transparent',
                    transition: 'all 0.2s ease',
                    letterSpacing: '-0.01em',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'var(--glass-bg-hover)'
                      e.currentTarget.style.color = 'var(--color-text-primary)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = 'var(--color-text-secondary)'
                    }
                  }}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <ThemeToggle />

          <Link to="/contact" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.875rem' }}>
            Get In Touch
          </Link>
        </div>
      </div>
    </nav>
  )
}
