import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GlassPanel from '../components/GlassPanel'
import ConsultationForm from '../components/ConsultationForm'
import ClientMarquee from '../components/ClientMarquee'
import Hero from '../components/Hero'
import { STAFF_ROLES, HOW_TO_START, PILLARS } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

function PillarsSection() {
  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-container">
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Our Approach</div>
          <h2 className="section-title">Architect · Engineer · ReEngineer</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A proven framework for building and scaling world-class development teams.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {PILLARS.map((p, i) => (
            <GlassPanel key={p.title} delay={i * 0.15} hover3d style={{ padding: 36 }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{p.icon}</div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 12, letterSpacing: '-0.02em' }}>{p.title}</h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>{p.desc}</p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowToStartSection() {
  const pathRef = useRef(null)

  useEffect(() => {
    const path = pathRef.current
    if (!path) return

    const ctx = gsap.context(() => {
      gsap.fromTo(path, { scaleY: 0, transformOrigin: 'top center' }, {
        scaleY: 1, duration: 1.5, ease: 'power3.inOut',
        scrollTrigger: {
          trigger: path,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-container">
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Process</div>
          <h2 className="section-title">How to Start</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            From introduction to delivery in four straightforward steps.
          </p>
        </div>

        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div
            ref={pathRef}
            style={{
              position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2,
              background: 'var(--gradient-accent)', transform: 'translateX(-50%) scaleY(0)',
              transformOrigin: 'top center', opacity: 0.3,
            }}
          />

          {HOW_TO_START.map((step, i) => (
            <GlassPanel key={step.title} delay={i * 0.15} style={{ flex: 1, minWidth: 200, padding: 32, textAlign: 'center', position: 'relative' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'var(--gradient-accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', fontWeight: 800, color: '#0A0A0B',
                margin: '0 auto 20px',
              }}>
                {step.step}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 8 }}>{step.title}</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{step.desc}</p>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  )
}

function StaffRolesSection() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pills = containerRef.current.querySelectorAll('.role-pill')
      gsap.fromTo(pills, { opacity: 0, scale: 0.8, y: 20 }, {
        opacity: 1, scale: 1, y: 0,
        duration: 0.5, stagger: 0.04, ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Specialized Staff</div>
          <h2 className="section-title">We Provide</h2>
        </div>

        <div ref={containerRef} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
          {STAFF_ROLES.map((role) => (
            <span
              key={role}
              className="role-pill glass-sm"
              style={{
                padding: '10px 22px',
                fontSize: '0.9rem',
                fontWeight: 500,
                borderRadius: 100,
                cursor: 'default',
                transition: 'all 0.25s ease',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(74,222,128,0.1)'
                e.currentTarget.style.borderColor = 'rgba(74,222,128,0.25)'
                e.currentTarget.style.color = 'var(--color-accent-mint)'
                e.currentTarget.style.boxShadow = '0 0 20px rgba(74,222,128,0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = ''
                e.currentTarget.style.borderColor = ''
                e.currentTarget.style.color = ''
                e.currentTarget.style.boxShadow = ''
              }}
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClientsSection() {
  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-container">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Trusted By</div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Companies that build with TechSpear talent
          </p>
        </div>
        <ClientMarquee />
      </div>
    </section>
  )
}

function ConsultationSection() {
  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="page-container">
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 className="section-title">Ready to Build?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Tell us about your team needs and we'll match you with top-tier talent within 48 hours.
            </p>
          </div>
          <ConsultationForm />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main>
      <Hero />
      <PillarsSection />
      <HowToStartSection />
      <StaffRolesSection />
      <ClientsSection />
      <ConsultationSection />
    </main>
  )
}
